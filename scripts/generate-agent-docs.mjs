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

assertCatalog(publicDir, files);

console.log(`Wrote ${files.map((file) => file.filename).join(", ")}`);

function assertCatalog(dir, generated) {
  const catalogPath = join(dir, ".well-known", "ai-catalog.json");
  const raw = readFileSync(catalogPath, "utf8");
  const catalog = JSON.parse(raw);
  if (!Array.isArray(catalog.entries) || catalog.entries.length === 0) {
    throw new Error("ai-catalog.json needs an entries array");
  }
  for (const phrase of ["Jeffrey", "Micap AI LLC", "AI LLC"]) {
    if (raw.includes(phrase)) {
      throw new Error(`ai-catalog.json contains forbidden text: ${phrase}`);
    }
  }
  if (/\bmcp\b/i.test(raw)) {
    throw new Error("ai-catalog.json must not claim an MCP server");
  }

  const listed = new Map();
  for (const entry of catalog.entries) {
    if (typeof entry.identifier !== "string" || !entry.identifier.startsWith("urn:air:micap.pro:")) {
      throw new Error("ai-catalog entry identifier must be a urn:air:micap.pro: URN");
    }
    if (typeof entry.displayName !== "string" || !entry.displayName.trim()) {
      throw new Error(`${entry.identifier} is missing displayName`);
    }
    if (typeof entry.url !== "string" || entry.data !== undefined) {
      throw new Error(`${entry.identifier} must have a url and no inline data`);
    }
    const pathname = new URL(entry.url).pathname.replace(/^\//, "");
    const expectedType = pathname.endsWith(".md")
      ? "text/markdown"
      : pathname === "llms.txt"
        ? "text/plain"
        : null;
    if (entry.type !== expectedType) {
      throw new Error(`${entry.identifier} type must be ${expectedType}`);
    }
    if (!Array.isArray(entry.representativeQueries) || entry.representativeQueries.length < 2) {
      throw new Error(`${entry.identifier} needs at least two representative queries`);
    }
    if (listed.has(pathname)) throw new Error(`ai-catalog.json lists ${pathname} twice`);
    listed.set(pathname, entry.identifier);
  }

  const expected = new Set(generated.map((file) => file.filename));
  for (const filename of expected) {
    if (!listed.has(filename)) throw new Error(`ai-catalog.json does not list ${filename}`);
  }
  for (const filename of listed.keys()) {
    if (!expected.has(filename)) throw new Error(`ai-catalog.json lists unknown file ${filename}`);
  }
}
