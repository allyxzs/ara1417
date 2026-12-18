import { createServer } from "node:http";
import { demo, forecast, plan, type Night } from "./aurora.ts";
import { PAGE } from "./pagina.ts";

export const PORT = 14170;

export function makeServer() {
  return createServer((req, res) => {
    const send = (code: number, body: string, type = "application/json") => {
      res.writeHead(code, { "Content-Type": type });
      res.end(body);
    };
    if (req.method === "GET" && req.url === "/") return send(200, PAGE, "text/html; charset=utf-8");
    if (req.method === "GET" && req.url === "/api/health")
      return send(200, JSON.stringify({ ok: true, agente: "ara1417", porta: PORT }));
    if (req.method === "GET" && req.url === "/api/demo") return send(200, JSON.stringify(demo()));
    if (req.method === "POST" && req.url === "/api/forecast") {
      let raw = "";
      req.on("data", (c) => (raw += c));
      req.on("end", () => {
        try {
          const data = JSON.parse(raw || "{}");
          const out = Array.isArray(data.nights) ? plan(data.nights as Night[]) : forecast(data as Night);
          send(200, JSON.stringify(out));
        } catch (err) {
          send(400, JSON.stringify({ error: String(err instanceof Error ? err.message : err) }));
        }
      });
      return;
    }
    return send(404, JSON.stringify({ error: "not found" }));
  });
}

export function serve(): void {
  makeServer().listen(PORT, "127.0.0.1", () =>
    console.log(`ARA 1417 at http://127.0.0.1:${PORT}`));
}
