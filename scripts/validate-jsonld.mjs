import fs from 'node:fs/promises';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');

async function listHtml(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'pagefind' || e.name === '_astro') continue;
      files.push(...(await listHtml(full)));
    } else if (e.name.endsWith('.html')) {
      files.push(full);
    }
  }
  return files;
}

const files = await listHtml(DIST);
let totalBlocks = 0;
let errors = 0;
const typeCounts = new Map();

for (const file of files) {
  const html = await fs.readFile(file, 'utf8');
  const re = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    totalBlocks++;
    try {
      const parsed = JSON.parse(m[1]);
      if (parsed['@context'] !== 'https://schema.org') {
        throw new Error('Missing @context https://schema.org');
      }
      const types = Array.isArray(parsed['@type']) ? parsed['@type'] : [parsed['@type']];
      for (const t of types) {
        typeCounts.set(t, (typeCounts.get(t) || 0) + 1);
      }
    } catch (err) {
      errors++;
      console.error(`[FAIL] ${path.relative(DIST, file)}: ${err.message}`);
    }
  }
}

console.log(`Validated ${totalBlocks} JSON-LD blocks across ${files.length} HTML pages.`);
console.log('Schema types:', Object.fromEntries(typeCounts));
if (errors > 0) {
  process.exit(1);
}
