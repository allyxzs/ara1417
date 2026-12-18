import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";
import { makeServer } from "../src/servidor.ts";

function keys(lang: string): Set<string> {
  const block = PAGE.match(new RegExp(lang + ": \\{([\\s\\S]*?)\\n\\},"))![1];
  return new Set([...block.matchAll(/"(\w+)":/g)].map((m) => m[1]));
}
test("three dictionaries, same keys", () => {
  assert.deepEqual(keys("en"), keys("pt"));
  assert.deepEqual(keys("en"), keys("es"));
});
test("selector and saved preference", () => {
  for (const t of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1417-lang"])
    assert.ok(PAGE.includes(t), t);
});
test("readmes exist and cross-link", () => {
  for (const name of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL("../" + name, import.meta.url), "utf-8");
    for (const other of ["README.md", "README.pt-BR.md", "README.es.md"])
      assert.ok(text.includes(other), `${name} -> ${other}`);
  }
});
test("health endpoint", async () => {
  const server = makeServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address() as { port: number };
  const res = await fetch(`http://127.0.0.1:${addr.port}/api/health`);
  const body = (await res.json()) as { ok: boolean; agente: string; porta: number };
  assert.equal(body.ok, true);
  assert.equal(body.agente, "ara1417");
  assert.equal(body.porta, 14170);
  server.close();
});
