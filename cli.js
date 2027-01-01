#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { formatIST } from "./shared/bloom-core.js";
import { evidencePack, run } from "./src/index.js";

const HELP = `Bloom 23, research

  node cli.js src/sample.json "Triva profit Q2 FY27"            search a file of records
  node cli.js src/sample.json "chip design" --json              the full result
  node cli.js src/sample.json "chip design" --pack              text to paste into an AI assistant`;

try {
  const args = process.argv.slice(2);
  const flags = args.filter((a) => a.startsWith("--"));
  const [file, ...question] = args.filter((a) => !a.startsWith("--"));
  if (!file || flags.includes("--help")) console.log(HELP);
  else {
    const input = JSON.parse(readFileSync(file, "utf8"));
    const query = question.join(" ") || input.query || "";
    const result = run({ ...input, query });
    if (flags.includes("--json")) console.log(JSON.stringify(result, null, 2));
    else if (flags.includes("--pack")) console.log(evidencePack(query, result));
    else {
      for (const r of result.records) console.log(`[${r.rank}] ${r.title}\n    ${r.excerpt}\n    ${r.source.name}, ${formatIST(r.at)}\n`);
      for (const n of result.notes) console.log(n);
    }
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
