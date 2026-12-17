export const methods = [
  "GET",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
  "HEAD",
  "OPTIONS",
];
export const formats = [
  "Sin cuerpo",
  "JSON",
  "Texto",
  "XML",
  "GraphQL",
  "URL encoded",
  "Multipart",
  "Binario",
] as const;
export type Row = {
  key: string;
  value: string;
  enabled: boolean;
  file?: File;
  upload?: boolean;
};
export const blank = (): Row => ({ key: "", value: "", enabled: true });
export function draft(url = "") {
  return {
    url,
    method: "GET",
    params: [] as Row[],
    headers: [] as Row[],
    fields: [] as Row[],
    auth: "Sin autenticación",
    username: "",
    secret: "",
    key: "X-API-Key",
    format: formats[0] as (typeof formats)[number],
    body: "",
    variables: "{}",
    file: undefined as File | undefined,
    timeout: "30",
    cookies: false,
    follow: true,
    status: "",
    contains: "",
    maxTime: "",
  };
}
export type Draft = ReturnType<typeof draft>;
export function allowsBody(method: string) {
  return !["GET", "HEAD"].includes(method.toUpperCase());
}

export function prepare(d: Draft, env: Row[]) {
  const vars = new Map(
    env.filter((r) => r.enabled && r.key).map((r) => [r.key, r.value]),
  );
  const resolve = (s: string) =>
    s.replace(/{{([\w.-]+)}}/g, (_, key: string) => {
      if (!vars.has(key)) throw Error("Falta la variable " + key);
      return vars.get(key)!;
    });
  const method = d.method.trim().toUpperCase();
  if (
    !/^[A-Z][A-Z0-9-]*$/.test(method) ||
    ["CONNECT", "TRACE", "TRACK"].includes(method)
  )
    throw Error("Método no admitido por el navegador.");
  const address = resolve(d.url.trim());
  if (!/^https?:\/\//i.test(address) || !URL.canParse(address))
    throw Error("Escribe una URL completa con http:// o https://");
  const url = new URL(address);
  if (url.username || url.password)
    throw Error("Usa la pestaña Auth para las credenciales.");
  url.hash = "";
  const headers = new Headers();
  const active = (rows: Row[]) => rows.filter((r) => r.enabled && r.key);
  for (const r of active(d.params))
    url.searchParams.append(resolve(r.key), resolve(r.value));
  for (const r of active(d.headers))
    headers.append(resolve(r.key), resolve(r.value));
  if (d.auth !== "Sin autenticación") {
    const secret = resolve(d.secret);
    if (!secret) throw Error("Completa el secreto en Auth.");
    if (d.auth === "Bearer") headers.set("Authorization", "Bearer " + secret);
    if (d.auth === "Basic") {
      const bytes = new TextEncoder().encode(
        resolve(d.username) + ":" + secret,
      );
      headers.set(
        "Authorization",
        "Basic " +
          btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join("")),
      );
    }
    if (d.auth === "API Key · header") headers.set(resolve(d.key), secret);
    if (d.auth === "API Key · query")
      url.searchParams.set(resolve(d.key), secret);
  }
  let body: BodyInit | undefined;
  const type = (value: string) => {
    if (!headers.has("content-type")) headers.set("Content-Type", value);
  };
  if (allowsBody(method)) {
    switch (d.format) {
      case "Sin cuerpo":
        break;
      case "Binario":
        if (!d.file) throw Error("Selecciona un archivo.");
        body = d.file;
        type(d.file.type || "application/octet-stream");
        break;
      case "Multipart": {
        const form = new FormData();
        headers.delete("Content-Type");
        for (const r of active(d.fields)) {
          if (r.upload && !r.file)
            throw Error("Selecciona el archivo de " + r.key);
          form.append(resolve(r.key), r.upload ? r.file! : resolve(r.value));
        }
        body = form;
        break;
      }
      case "URL encoded": {
        const form = new URLSearchParams();
        for (const r of active(d.fields))
          form.append(resolve(r.key), resolve(r.value));
        body = form.toString();
        type("application/x-www-form-urlencoded");
        break;
      }
      case "GraphQL":
        body = JSON.stringify({
          query: resolve(d.body),
          variables: JSON.parse(resolve(d.variables)),
        });
        type("application/json");
        break;
      default:
        body = resolve(d.body);
        if (d.format === "JSON") JSON.parse(body);
        type(
          {
            JSON: "application/json",
            Texto: "text/plain",
            XML: "application/xml",
          }[d.format],
        );
    }
  }
  const timeout = Number(d.timeout) * 1000;
  if (!(timeout >= 1 && timeout <= 600000))
    throw Error("El tiempo de espera debe estar entre 0,001 y 600 segundos.");
  const options: RequestInit = {
    method,
    headers,
    body,
    credentials: d.cookies ? "include" : "omit",
    redirect: d.follow ? "follow" : "error",
    referrerPolicy: "no-referrer",
  };
  return { url, options, timeout };
}

export function curl(d: Draft, env: Row[]) {
  const {
    url,
    options: { method, headers, body },
  } = prepare(d, env);
  if (body !== undefined && typeof body !== "string")
    throw Error("La exportación a cURL admite solo cuerpos de texto.");
  const quote = (v: string) => "'" + v.replaceAll("'", "'\\''") + "'";
  const parts = [
    "curl --globoff",
    method === "HEAD" ? "--head" : "-X " + quote(method!),
    quote(url.href),
  ];
  new Headers(headers).forEach((v, k) =>
    parts.push("-H " + quote(k + ": " + v)),
  );
  if (body !== undefined) parts.push("--data-raw " + quote(body));
  return parts.join(" ");
}

// Read a small, explicit subset of shell quoting. Never evaluate a command.
export function fromCurl(input: string) {
  const args: string[] = [];
  let word = "",
    quote = "",
    started = false;
  const source = input.trim().replace(/\\\r?\n/g, "");
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (!quote && /\s/.test(c)) {
      if (started) args.push(word);
      word = "";
      started = false;
      continue;
    }
    started = true;
    if (c === "\\" && quote !== "'") {
      if (++i >= source.length) throw Error("Escape incompleto.");
      word += source[i];
    } else if (quote === c) quote = "";
    else if (!quote && (c === "'" || c === '"')) quote = c;
    else word += c;
  }
  if (started) args.push(word);
  if (quote || args.shift() !== "curl")
    throw Error("Revisa las comillas y el comando curl.");
  const d = draft();
  let explicit = false;
  const next = () => {
    const v = args.shift();
    if (v === undefined) throw Error("Falta un valor en cURL.");
    return v;
  };
  while (args.length) {
    const flag = next();
    if (flag === "--globoff") continue;
    if (flag === "-X" || flag === "--request") {
      d.method = next().toUpperCase();
      explicit = true;
    } else if (flag === "--head" || flag === "-I") {
      d.method = "HEAD";
      explicit = true;
    } else if (flag === "-H" || flag === "--header") {
      const h = next(),
        i = h.indexOf(":");
      if (i < 1) throw Error("Cabecera inválida.");
      d.headers.push({
        ...blank(),
        key: h.slice(0, i),
        value: h.slice(i + 1).trim(),
      });
    } else if (["-d", "--data", "--data-raw", "--json"].includes(flag)) {
      if (d.format !== "Sin cuerpo") throw Error("Se admite un solo cuerpo.");
      d.body = next();
      d.format = flag === "--json" ? "JSON" : "Texto";
      if (!explicit) d.method = "POST";
      if (flag !== "--data-raw" && d.body.startsWith("@"))
        throw Error("Selecciona los archivos manualmente.");
    } else if (!d.url && !flag.startsWith("-")) d.url = flag;
    else throw Error("Opción de cURL no admitida.");
  }
  if (!d.url) throw Error("Falta la URL.");
  if (d.format === "Texto") {
    const content = d.headers.find(
      (h) => h.key.toLowerCase() === "content-type",
    );
    if (!content)
      d.headers.push({
        ...blank(),
        key: "Content-Type",
        value: "application/x-www-form-urlencoded",
      });
    else if (content.value.includes("json")) d.format = "JSON";
  }
  return d;
}
