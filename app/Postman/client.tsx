"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  allowsBody,
  blank,
  curl,
  draft,
  formats,
  fromCurl,
  methods,
  prepare,
  type Draft,
  type Row,
} from "./request";
import s from "./page.module.css";

const demo = "https://jsonplaceholder.typicode.com/posts/1";
const tabs = [
  "Params",
  "Headers",
  "Auth",
  "Body",
  "Variables",
  "Pruebas",
  "Ajustes",
];
const storageKey = "http-client:saved:v1";
type Entry = { name: string; request: Draft };
type Result = {
  status: number;
  label: string;
  elapsed: number;
  headers: string;
  blob: Blob;
  raw: string;
  pretty: string;
  checks: [string, boolean][];
};

function Rows({
  rows,
  change,
  files = false,
  hidden = false,
}: {
  rows: Row[];
  change: (rows: Row[]) => void;
  files?: boolean;
  hidden?: boolean;
}) {
  return (
    <>
      {[...rows, blank()].map((row, i) => {
        const update = (patch: Partial<Row>) => {
          const copy = rows.slice();
          copy[i] = { ...row, ...patch };
          change(copy);
        };
        return (
          <div className={s.line} key={i}>
            <input
              aria-label={"Activar fila " + (i + 1)}
              type="checkbox"
              checked={row.enabled}
              onChange={(e) => update({ enabled: e.target.checked })}
            />
            <input
              aria-label={"Clave " + (i + 1)}
              placeholder="Clave"
              value={row.key}
              onChange={(e) => update({ key: e.target.value })}
            />
            {files && (
              <select
                aria-label="Tipo de campo"
                value={row.upload ? "Archivo" : "Texto"}
                onChange={(e) =>
                  update({
                    upload: e.target.value === "Archivo",
                    file: undefined,
                  })
                }
              >
                <option>Texto</option>
                <option>Archivo</option>
              </select>
            )}
            {files && row.upload ? (
              <label className={s.file}>
                {row.file?.name || "Elegir archivo"}
                <input
                  type="file"
                  onChange={(e) => update({ file: e.target.files?.[0] })}
                />
              </label>
            ) : (
              <input
                aria-label={"Valor " + (i + 1)}
                placeholder="Valor"
                type={hidden ? "password" : "text"}
                value={row.value}
                onChange={(e) => update({ value: e.target.value })}
              />
            )}
            <button
              aria-label={"Eliminar fila " + (i + 1)}
              disabled={i === rows.length}
              onClick={() => change(rows.filter((_, n) => n !== i))}
            >
              ×
            </button>
          </div>
        );
      })}
    </>
  );
}

function Editor({
  tab,
  d,
  patch,
  env,
  setEnv,
}: {
  tab: string;
  d: Draft;
  patch: (p: Partial<Draft>) => void;
  env: Row[];
  setEnv: (rows: Row[]) => void;
}) {
  const field = (
    key:
      | "username"
      | "key"
      | "secret"
      | "timeout"
      | "status"
      | "contains"
      | "maxTime",
    label: string,
    type = "text",
  ) => (
    <label>
      {label}
      <input
        type={type}
        value={d[key]}
        onChange={(e) => patch({ [key]: e.target.value })}
      />
    </label>
  );
  switch (tab) {
    case "Params":
      return (
        <>
          <p>Se añaden a los parámetros de la URL. Puedes repetir claves.</p>
          <Rows rows={d.params} change={(params) => patch({ params })} />
        </>
      );
    case "Headers":
      return (
        <>
          <p>El navegador controla algunas cabeceras como Host y Cookie.</p>
          <Rows rows={d.headers} change={(headers) => patch({ headers })} />
        </>
      );
    case "Variables":
      return (
        <>
          <p>
            Usa <code>{"{{baseUrl}}"}</code> o <code>{"{{token}}"}</code> en las
            peticiones. Solo duran mientras esta página esté abierta.
          </p>
          <Rows hidden rows={env} change={setEnv} />
        </>
      );
    case "Auth":
      return (
        <div className={s.line}>
          <label>
            Autenticación
            <select
              value={d.auth}
              onChange={(e) => patch({ auth: e.target.value, secret: "" })}
            >
              {[
                "Sin autenticación",
                "Bearer",
                "Basic",
                "API Key · header",
                "API Key · query",
              ].map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </label>
          {d.auth === "Basic" && field("username", "Usuario")}
          {d.auth.startsWith("API") && field("key", "Nombre")}
          {d.auth !== "Sin autenticación" &&
            field(
              "secret",
              d.auth === "Basic" ? "Contraseña" : "Token o clave",
              "password",
            )}
        </div>
      );
    case "Body":
      return !allowsBody(d.method) ? (
        <p>Para enviar un cuerpo cambia el método, por ejemplo a POST.</p>
      ) : (
        <>
          <select
            aria-label="Formato del cuerpo"
            value={d.format}
            onChange={(e) =>
              patch({ format: e.target.value as Draft["format"] })
            }
          >
            {formats.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
          {d.format === "Binario" ? (
            <label>
              Archivo {d.file?.name}
              <input
                type="file"
                onChange={(e) => patch({ file: e.target.files?.[0] })}
              />
            </label>
          ) : ["Multipart", "URL encoded"].includes(d.format) ? (
            <Rows
              files={d.format === "Multipart"}
              rows={d.fields}
              change={(fields) => patch({ fields })}
            />
          ) : (
            d.format !== "Sin cuerpo" && (
              <textarea
                aria-label="Cuerpo"
                spellCheck={false}
                value={d.body}
                onChange={(e) => patch({ body: e.target.value })}
              />
            )
          )}
          {d.format === "GraphQL" && (
            <label>
              Variables GraphQL (JSON)
              <textarea
                value={d.variables}
                onChange={(e) => patch({ variables: e.target.value })}
              />
            </label>
          )}
        </>
      );
    case "Pruebas":
      return (
        <>
          <p>
            Las condiciones que completes se comprueban al recibir la respuesta.
          </p>
          <div className={s.line}>
            {field("status", "Estado esperado", "number")}
            {field("contains", "El cuerpo contiene")}
            {field("maxTime", "Máximo (ms)", "number")}
          </div>
        </>
      );
    case "Ajustes":
      return (
        <div className={s.line}>
          {field("timeout", "Tiempo límite (s)", "number")}
          <label>
            <input
              type="checkbox"
              checked={d.cookies}
              onChange={(e) => patch({ cookies: e.target.checked })}
            />{" "}
            Incluir cookies permitidas
          </label>
          <label>
            <input
              type="checkbox"
              checked={d.follow}
              onChange={(e) => patch({ follow: e.target.checked })}
            />{" "}
            Seguir redirecciones
          </label>
        </div>
      );
  }
}

async function execute(
  d: Draft,
  env: Row[],
  controller: AbortController,
): Promise<Result> {
  const { url, options, timeout } = prepare(d, env);
  const timer = setTimeout(
    () => controller.abort("Tiempo de espera agotado."),
    timeout,
  );
  try {
    const start = performance.now();
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      cache: "no-store",
    });
    const blob = await response.blob();
    const elapsed = Math.round(performance.now() - start);
    const raw = await blob.text();
    let pretty = raw;
    try {
      pretty = JSON.stringify(JSON.parse(raw), null, 2);
    } catch {
      /* Plain text or binary */
    }
    const checks: Result["checks"] = [];
    if (d.status)
      checks.push(["Estado " + d.status, response.status === Number(d.status)]);
    if (d.contains)
      checks.push(["Contenido esperado", raw.includes(d.contains)]);
    if (d.maxTime)
      checks.push(["Hasta " + d.maxTime + " ms", elapsed <= Number(d.maxTime)]);
    return {
      status: response.status,
      label: response.statusText,
      elapsed,
      blob,
      raw,
      pretty,
      checks,
      headers: Array.from(response.headers, ([k, v]) => k + ": " + v).join(
        "\n",
      ),
    };
  } catch {
    throw Error(
      controller.signal.aborted
        ? controller.signal.reason
        : "No se pudo leer la respuesta. Revisa la red, CORS, HTTPS, redirecciones y la URL. Puedes probar con cURL desde tu terminal.",
    );
  } finally {
    clearTimeout(timer);
  }
}

export default function HttpClient() {
  const [d, setD] = useState(() => draft(demo));
  const [env, setEnv] = useState<Row[]>([]);
  const [tab, setTab] = useState(tabs[0]);
  const [view, setView] = useState("Formato");
  const [saved, setSaved] = useState<Entry[]>([]);
  const [history, setHistory] = useState<Entry[]>([]);
  const [result, setResult] = useState<Result>();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [command, setCommand] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const pending = useRef<AbortController | null>(null);
  const patch = (p: Partial<Draft>) => setD({ ...d, ...p });
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (Array.isArray(stored)) setSaved(stored);
    } catch {
      setMessage("No se pudo leer la colección local.");
    }
    return () => pending.current?.abort();
  }, []);
  function persist(entries: Entry[]) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(entries));
      setSaved(entries);
      setMessage("Colección actualizada.");
    } catch {
      setMessage("No se pudo guardar en este navegador.");
    }
  }
  function save() {
    const name = prompt(
      "Nombre de la petición. La URL, parámetros, headers y cuerpo se guardan en texto plano. Usa variables para datos sensibles. Se excluyen secretos de Auth y archivos.",
    );
    if (!name?.trim()) return;
    const rest = saved.filter((x) => x.name !== name);
    if (
      rest.length !== saved.length &&
      !confirm("¿Reemplazar la petición guardada?")
    )
      return;
    const request = {
      ...d,
      secret: d.secret.match(/^{{[\w.-]+}}$/) ? d.secret : "",
      file: undefined,
      fields: d.fields.map((r) => ({ ...r, file: undefined })),
    };
    persist([{ name, request }, ...rest]);
  }
  function load(request: Draft) {
    setD(request);
    setResult(undefined);
    setTab("Params");
    setMessage("");
  }
  async function send() {
    if (pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setBusy(true);
    setResult(undefined);
    setMessage("");
    setView("Formato");
    try {
      const response = await execute(d, env, controller);
      setResult(response);
      setHistory((old) =>
        [{ name: response.status + " · " + d.url, request: d }, ...old].slice(
          0,
          25,
        ),
      );
    } catch (e) {
      setMessage((e as Error).message);
    } finally {
      pending.current = null;
      setBusy(false);
    }
  }
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("Copiado al portapapeles.");
    } catch {
      setMessage("El navegador no permite copiar al portapapeles.");
    }
  }
  function download(blob: Blob) {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "respuesta";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  }
  const content =
    result &&
    (view === "Formato"
      ? result.pretty
      : view === "Original"
        ? result.raw
        : result.headers);
  const list = (entries: Entry[], local: boolean) =>
    entries.map(({ name, request }, i) => (
      <div key={i} className={s.entry}>
        <button disabled={busy} onClick={() => load(request)} title={name}>
          <strong>{request.method}</strong> {name}
        </button>
        {local && (
          <button
            aria-label={"Eliminar " + name}
            onClick={() => {
              if (confirm("¿Eliminar " + name + "?"))
                persist(saved.filter((_, n) => n !== i));
            }}
          >
            ×
          </button>
        )}
      </div>
    ));
  return (
    <main
      className={s.page}
      lang="es"
      onKeyDown={(e) => {
        if (
          (e.ctrlKey || e.metaKey) &&
          e.key === "Enter" &&
          !dialog.current?.open
        ) {
          e.preventDefault();
          void send();
        }
      }}
    >
      <header>
        <Link href="/rest-lite">← REST Lite</Link>
        <h1>Cliente HTTP</h1>
        <span>Backend Knowledge Lab</span>
      </header>
      <div className={s.grid}>
        <aside>
          <h2>Colección local</h2>
          {list(saved, true)}
          {!saved.length && (
            <p>Guarda una petición para reutilizarla en este navegador.</p>
          )}
          <h2>Historial de sesión</h2>
          {list(history, false)}
          {history.length ? (
            <button onClick={() => setHistory([])}>Vaciar historial</button>
          ) : (
            <p>Las respuestas recibidas aparecerán aquí.</p>
          )}
        </aside>
        <div className={s.workspace}>
          <div className={s.actions}>
            <button disabled={busy} onClick={() => load(draft())}>
              ＋ Nueva
            </button>
            <button onClick={save}>Guardar</button>
            <button disabled={busy} onClick={() => dialog.current?.showModal()}>
              Importar cURL
            </button>
            <button
              onClick={() => {
                try {
                  const value = curl(d, env);
                  if (
                    confirm(
                      "El comando incluirá las credenciales y variables resueltas. ¿Copiar?",
                    )
                  )
                    void copy(value);
                } catch (e) {
                  setMessage((e as Error).message);
                }
              }}
            >
              Copiar cURL
            </button>
          </div>
          <dialog ref={dialog}>
            <h2>Importar cURL</h2>
            <p>
              Admite URL, -X, -H y -d. Revisa las cabeceras antes de guardar.
            </p>
            <textarea
              aria-label="Comando cURL"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
            />
            <div className={s.actions}>
              <button
                onClick={() => {
                  try {
                    load(fromCurl(command));
                    setCommand("");
                    dialog.current?.close();
                  } catch (e) {
                    alert((e as Error).message);
                  }
                }}
              >
                Importar
              </button>
              <button
                onClick={() => {
                  setCommand("");
                  dialog.current?.close();
                }}
              >
                Cerrar
              </button>
            </div>
          </dialog>
          <section>
            <div className={s.bar}>
              <select
                aria-label="Método"
                value={methods.includes(d.method) ? d.method : "Otro"}
                onChange={(e) =>
                  patch({
                    method: e.target.value === "Otro" ? "" : e.target.value,
                  })
                }
              >
                {[...methods, "Otro"].map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
              <input
                aria-label="URL"
                placeholder="https://api.example.com"
                spellCheck={false}
                autoComplete="off"
                value={d.url}
                onChange={(e) => patch({ url: e.target.value })}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.ctrlKey && !e.metaKey)
                    void send();
                }}
              />
              {busy ? (
                <button
                  onClick={() => pending.current?.abort("Petición cancelada.")}
                >
                  Cancelar
                </button>
              ) : (
                <button
                  className={s.send}
                  onClick={send}
                  title="Ctrl / ⌘ + Enter"
                >
                  Enviar ↗
                </button>
              )}
            </div>
            {!methods.includes(d.method) && (
              <input
                aria-label="Método personalizado"
                placeholder="PROPFIND"
                value={d.method}
                onChange={(e) =>
                  patch({ method: e.target.value.toUpperCase() })
                }
              />
            )}
            <nav>
              {tabs.map((t) => (
                <button
                  key={t}
                  aria-pressed={tab === t}
                  onClick={() => setTab(t)}
                >
                  {t}
                </button>
              ))}
            </nav>
            <Editor key={tab} {...{ tab, d, patch, env, setEnv }} />
          </section>
          {message && (
            <p className={s.message} role="status">
              {message}
            </p>
          )}
          <section aria-label="Respuesta">
            <div className={s.actions}>
              <h2>Respuesta</h2>
              {result && (
                <>
                  <strong className={result.status >= 400 ? s.fail : s.ok}>
                    {result.status} {result.label}
                  </strong>
                  <span>{result.elapsed} ms</span>
                  <span>{result.blob.size} B</span>
                  <button onClick={() => copy(content ?? "")}>Copiar</button>
                  <button onClick={() => download(result.blob)}>
                    Descargar
                  </button>
                </>
              )}
            </div>
            {result ? (
              <>
                {result.checks.map(([name, pass]) => (
                  <div key={name} className={pass ? s.ok : s.fail}>
                    {pass ? "✓ Pasa" : "✕ Falla"} · {name}
                  </div>
                ))}
                <nav>
                  {["Formato", "Original", "Headers"].map((t) => (
                    <button
                      key={t}
                      aria-pressed={view === t}
                      onClick={() => setView(t)}
                    >
                      {t}
                    </button>
                  ))}
                </nav>
                <pre>{content || "Sin contenido"}</pre>
              </>
            ) : (
              <p>
                {busy
                  ? "Esperando respuesta…"
                  : "Pulsa Enviar o Ctrl + Enter para probar la petición."}
              </p>
            )}
          </section>
          <p>
            Conexión directa desde tu navegador. La API debe permitir CORS y, si
            el sitio usa HTTPS, el destino también debe ser compatible. Usa
            Variables para secretos.
          </p>
        </div>
      </div>
    </main>
  );
}
