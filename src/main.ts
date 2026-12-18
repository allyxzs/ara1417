import { readFileSync } from "node:fs";
import { demo, forecast, plan, type Night } from "./aurora.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const args = process.argv.slice(2).filter((x) => !x.startsWith("--lang"));
const cmd = args[0];
if (cmd === "--version") console.log("ara1417 1.0.0");
else if (cmd === "demo") console.log(JSON.stringify(demo(), null, 2));
else if (cmd === "forecast") {
  const data = JSON.parse(readFileSync(args[1], "utf-8"));
  const out = Array.isArray(data.nights) ? plan(data.nights as Night[]) : forecast(data as Night);
  console.log(JSON.stringify(out, null, 2));
} else if (cmd === "grafico") process.stdout.write(graficoSvg());
else if (cmd === "serve") serve();
else console.log("usage: ara1417 demo | forecast <file.json> | grafico | serve | --version");
