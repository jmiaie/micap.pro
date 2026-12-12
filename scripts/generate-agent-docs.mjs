import { createRequire } from "node:module";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const require = createRequire(import.meta.url);
const root = dirname(dirname(fileURLToPath(import.meta.url)));

// Static export (`output: "export"`) has no route handlers. These files are
// written into `public/` so `next build` copies them into the export as-is.
const sources = [
  "lib/site.ts",
  "lib/legal.ts",
  "lib/markdown-path.ts",
  "lib/page-copy.ts",
  "lib/legal-content.ts",
  "lib/agent-docs.ts",
];

const outDir = join(tmpdir(), "micap-agent-docs");
rmSync(outDir, { recursive: true, force: true });

for (const rel of sources) {
  const source = readFileSync(join(root, rel), "utf8");
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
      esModuleInterop: true,
      strict: true,
    },
    fileName: rel,
    reportDiagnostics: true,
  });
  const errors = (transpiled.diagnostics ?? []).filter(
    (diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error,
  );
  if (errors.length > 0) {
    for (const error of errors) {
      console.error(ts.flattenDiagnosticMessageText(error.messageText, "\n"));
    }
    process.exit(1);
  }
  const dest = join(outDir, rel.replace(/\.ts$/, ".js"));
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, transpiled.outputText);
}

const { buildAgentFiles } = require(join(outDir, "lib/agent-docs.js"));
const files = buildAgentFiles();
const publicDir = join(root, "public");

for (const file of files) {
  if (!/^(llms\.txt|[a-z0-9-]+\.md)$/.test(file.filename)) {
    throw new Error(`Refusing to write ${file.filename}`);
  }
  writeFileSync(join(publicDir, file.filename), file.body);
}

console.log(`Wrote ${files.map((file) => file.filename).join(", ")}`);
