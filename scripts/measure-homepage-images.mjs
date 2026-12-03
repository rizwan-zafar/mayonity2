import { readFileSync, statSync, existsSync } from "node:fs";
import path from "node:path";

const base = "http://127.0.0.1:3010";
const html = await fetch(base).then((r) => r.text());

const srcs = new Set();
for (const match of html.matchAll(/(?:src|srcset)="([^"]+)"/g)) {
  const value = match[1];
  for (const part of value.split(",")) {
  const url = part.trim().split(/\s+/)[0];
    if (url) srcs.add(url);
  }
}

let total = 0;
for (const raw of srcs) {
  try {
    const url = raw.startsWith("http") ? raw : `${base}${raw.startsWith("/") ? "" : "/"}${raw}`;
    const res = await fetch(url);
    const buf = Buffer.from(await res.arrayBuffer());
    total += buf.length;
  } catch {
    const filePath = raw.startsWith("/") ? path.join(process.cwd(), "public", raw.slice(1)) : null;
    if (filePath && existsSync(filePath)) total += statSync(filePath).size;
  }
}

console.log(`Distinct image-related URLs: ${srcs.size}`);
console.log(`Approx total transferred bytes: ${total} (${(total / 1024).toFixed(1)} KB)`);