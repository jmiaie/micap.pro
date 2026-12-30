import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

// Next.js writes each flight chunk as its own inline script. WattPing counts
// those tags toward page_weight (full marks at <= 10 non-JSON-LD scripts and
// <= 200 KB of HTML). Merge the chunks into the first flight script so they
// still run, in order, as one classic script.
const MAX_NON_JSON_LD_SCRIPTS = 10;
const MAX_HTML_BYTES = 200 * 1024;
const FLIGHT_STATEMENT =
  /^(?:\(self\.__next_f=self\.__next_f\|\|\[\]\)|self\.__next_f)\.push\([\s\S]*\)$/;

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "out");

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, files);
    else if (name.endsWith(".html")) files.push(path);
  }
  return files;
}

function findScripts(html, file) {
  const scripts = [];
  const lower = html.toLowerCase();
  let i = 0;
  while (i < html.length) {
    const start = lower.indexOf("<script", i);
    if (start === -1) break;
    const boundary = html[start + 7];
    if (boundary && boundary !== ">" && !/\s/.test(boundary)) {
      i = start + 7;
      continue;
    }
    let j = start + 7;
    let quote = null;
    for (; j < html.length; j++) {
      const char = html[j];
      if (quote) {
        if (char === quote) quote = null;
        continue;
      }
      if (char === '"' || char === "'") {
        quote = char;
        continue;
      }
      if (char === ">") break;
    }
    if (j >= html.length || html[j] !== ">") {
      throw new Error(`${file}: unclosed <script> tag`);
    }
    const attrs = html.slice(start + 7, j);
    if (/\/\s*$/.test(attrs)) {
      scripts.push({
        start,
        end: j + 1,
        attrs,
        body: "",
        openTag: html.slice(start, j + 1),
      });
      i = j + 1;
      continue;
    }
    const close = lower.indexOf("</script>", j + 1);
    if (close === -1) throw new Error(`${file}: unclosed <script> tag`);
    scripts.push({
      start,
      end: close + "</script>".length,
      attrs,
      body: html.slice(j + 1, close),
      openTag: html.slice(start, j + 1),
    });
    i = close + "</script>".length;
  }
  return scripts;
}

function isJsonLd(script) {
  return /(?:^|\s)type\s*=\s*["']application\/ld\+json["']/i.test(script.attrs);
}

function hasSrc(script) {
  return /(?:^|\s)src\s*=/i.test(script.attrs);
}

function splitStatements(source) {
  const parts = [];
  let start = 0;
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (quote) {
      if (escaped) {
        escaped = false;
        continue;
      }
      if (char === "\\") {
        escaped = true;
        continue;
      }
      if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === "`") {
      quote = char;
      continue;
    }
    if (char === "(" || char === "[" || char === "{") {
      depth += 1;
      continue;
    }
    if (char === ")" || char === "]" || char === "}") {
      depth -= 1;
      continue;
    }
    if (char === ";" && depth === 0) {
      parts.push(source.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(source.slice(start));
  return parts.map((part) => part.trim()).filter(Boolean);
}

function isFlight(script) {
  if (hasSrc(script) || isJsonLd(script)) return false;
  if (/(?:^|\s)type\s*=/i.test(script.attrs)) return false;
  const statements = splitStatements(script.body);
  return (
    statements.length > 0 &&
    statements.every((statement) => FLIGHT_STATEMENT.test(statement))
  );
}

function flightSource(body, file) {
  const trimmed = body.trim();
  if (trimmed.endsWith("\\")) {
    throw new Error(`${file}: flight script ends with a backslash`);
  }
  return trimmed.replace(/;+$/, "");
}

function sameValue(left, right) {
  if (Object.is(left, right)) return true;
  if (typeof left !== "object" || typeof right !== "object" || left === null || right === null) {
    return false;
  }
  if (Array.isArray(left) !== Array.isArray(right)) return false;
  if (Array.isArray(left)) {
    if (left.length !== right.length) return false;
    for (let index = 0; index < left.length; index++) {
      if (!sameValue(left[index], right[index])) return false;
    }
    return true;
  }
  const leftKeys = Object.keys(left);
  const rightKeys = Object.keys(right);
  if (leftKeys.length !== rightKeys.length) return false;
  for (const key of leftKeys) {
    if (!Object.hasOwn(right, key) || !sameValue(left[key], right[key])) return false;
  }
  return true;
}

function replay(source) {
  const context = { self: {} };
  vm.createContext(context);
  vm.runInContext(source, context, { timeout: 1000 });
  return context.self.__next_f;
}

function counts(scripts) {
  const jsonLd = scripts.filter(isJsonLd).length;
  const external = scripts.filter(hasSrc).length;
  const flight = scripts.filter(isFlight).length;
  return {
    total: scripts.length,
    jsonLd,
    external,
    flight,
    nonJsonLd: scripts.length - jsonLd,
  };
}

function consolidate(html, file) {
  const scripts = findScripts(html, file);
  const before = counts(scripts);
  const flights = scripts.filter(isFlight);
  if (flights.length <= 1) {
    if (flights.length === 1) {
      new vm.Script(flights[0].body, { filename: file });
    }
    return { html, before, after: before, changed: false };
  }

  const parts = flights.map((script) => flightSource(script.body, file));
  const merged = parts.join(";\n");
  if (/<\/script/i.test(merged)) {
    throw new Error(`${file}: merged flight script contains </script>`);
  }
  new vm.Script(merged, { filename: file });

  const separate = { self: {} };
  vm.createContext(separate);
  for (const script of flights) {
    vm.runInContext(script.body, separate, { timeout: 1000 });
  }
  if (!sameValue(separate.self.__next_f, replay(merged))) {
    throw new Error(`${file}: merged flight script changed the payload`);
  }

  const first = flights[0];
  const drop = new Set(flights.slice(1));
  let next = "";
  let cursor = 0;
  for (const script of scripts) {
    if (script === first) {
      next += html.slice(cursor, script.start);
      next += `${script.openTag}${merged}</script>`;
      cursor = script.end;
    } else if (drop.has(script)) {
      next += html.slice(cursor, script.start);
      cursor = script.end;
    }
  }
  next += html.slice(cursor);

  const rewritten = findScripts(next, file);
  const flightAgain = rewritten.filter(isFlight);
  if (flightAgain.length !== 1 || flightAgain[0].body !== merged) {
    throw new Error(`${file}: rewritten flight script did not parse back out of the HTML`);
  }
  const keptBefore = scripts.filter((script) => !isFlight(script));
  const keptAfter = rewritten.filter((script) => !isFlight(script));
  if (
    keptBefore.length !== keptAfter.length ||
    keptBefore.some((script, index) => script.body !== keptAfter[index].body || script.attrs !== keptAfter[index].attrs)
  ) {
    throw new Error(`${file}: a non-flight script was changed`);
  }

  return { html: next, before, after: counts(rewritten), changed: true };
}

const files = walk(root).sort();
if (files.length === 0) {
  console.error(`No HTML files in ${root}`);
  process.exit(1);
}

let mergedFiles = 0;
const failures = [];
for (const file of files) {
  const html = readFileSync(file, "utf8");
  const result = consolidate(html, relative(root, file));
  if (result.changed) {
    writeFileSync(file, result.html);
    mergedFiles += 1;
  }
  const bytes = Buffer.byteLength(result.html);
  const label = relative(root, file);
  console.log(
    `${label}: non-JSON-LD scripts ${result.before.nonJsonLd} -> ${result.after.nonJsonLd} ` +
      `(external ${result.after.external}, JSON-LD ${result.after.jsonLd}, ` +
      `flight ${result.before.flight} -> ${result.after.flight}); ` +
      `HTML ${Buffer.byteLength(html)} -> ${bytes} bytes`,
  );
  if (result.after.nonJsonLd > MAX_NON_JSON_LD_SCRIPTS) {
    failures.push(
      `${label} has ${result.after.nonJsonLd} non-JSON-LD scripts (limit ${MAX_NON_JSON_LD_SCRIPTS})`,
    );
  }
  if (bytes > MAX_HTML_BYTES) {
    failures.push(`${label} is ${bytes} bytes (limit ${MAX_HTML_BYTES})`);
  }
}

if (failures.length > 0) {
  for (const failure of failures) console.error(failure);
  process.exit(1);
}

console.log(`Merged Next.js flight scripts in ${mergedFiles} HTML files.`);
