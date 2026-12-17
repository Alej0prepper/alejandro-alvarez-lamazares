import { expect, it } from "vitest";
import { draft, prepare, fromCurl, curl, blank } from "./request";

const url = "https://example.test/items";
const row = (key: string, value: string) => ({ ...blank(), key, value });

it("preserves repeat parameters and resolves enabled values without mutating templates", () => {
  const d = draft("{{base}}?q=one");
  d.params = [row("q", "a&b"), { ...row("q", "ignored"), enabled: false }];
  d.auth = "Bearer";
  d.secret = "{{token}}";
  const req = prepare(d, [row("base", url), row("token", "sample")]);
  expect(req.url.searchParams.getAll("q")).toEqual(["one", "a&b"]);
  expect(new Headers(req.options.headers).get("authorization")).toBe(
    "Bearer sample",
  );
  expect(d.secret).toBe("{{token}}");
  expect(req.options.credentials).toBe("omit");
});
it("rejects invalid inputs before fetch", () => {
  for (const address of [
    "file:///test",
    "https://user:pw@example.test",
    "{{missing}}",
  ])
    expect(() => prepare(draft(address), [])).toThrow();
  for (const method of ["CONNECT", "TRACE", "TRACK", ""])
    expect(() => prepare({ ...draft(url), method }, [])).toThrow();
  expect(() =>
    prepare({ ...draft(url), method: "POST", format: "JSON", body: "{" }, []),
  ).toThrow();
});
it("keeps GET and HEAD bodyless", () => {
  for (const method of ["GET", "HEAD"])
    expect(
      prepare({ ...draft(url), method, format: "JSON", body: "bad" }, [])
        .options.body,
    ).toBeUndefined();
});
it("lets fetch assign the multipart boundary and retains files", () => {
  const file = new File(["abc"], "sample.txt");
  const req = prepare(
    {
      ...draft(url),
      method: "PATCH",
      format: "Multipart",
      fields: [{ ...row("test", ""), upload: true, file }],
      headers: [row("Content-Type", "multipart/form-data")],
    },
    [],
  );
  expect(new Headers(req.options.headers).has("Content-Type")).toBe(false);
  expect((req.options.body as FormData).get("test")).toBe(file);
});
it("round trips quotes, headers and JSON through curl", () => {
  const d = draft(url);
  d.method = "PUT";
  d.format = "JSON";
  d.body = JSON.stringify({ text: "a'b $HOME" });
  const restored = fromCurl(curl(d, []));
  expect(restored.body).toBe(d.body);
  expect(restored.method).toBe(d.method);
  expect(restored.format).toBe("JSON");
  expect(() => fromCurl("curl " + url + " --unsupported")).toThrow();
});
it("encodes form data, Basic auth and query keys", () => {
  const d = draft(url);
  d.method = "POST";
  d.format = "URL encoded";
  d.fields = [row("a", "b c")];
  d.auth = "Basic";
  d.username = "a";
  d.secret = "b";
  const req = prepare(d, []);
  expect(req.options.body).toBe("a=b+c");
  expect(new Headers(req.options.headers).get("authorization")).toBe(
    "Basic YTpi",
  );
  d.auth = "API Key · query";
  expect(prepare(d, []).url.searchParams.get(d.key)).toBe("b");
});
