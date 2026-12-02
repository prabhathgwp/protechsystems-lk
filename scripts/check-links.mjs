import fs from 'node:fs';
import path from 'node:path';

const dist = path.join(process.cwd(), 'dist');

function walk(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name !== 'pagefind' && e.name !== '_astro') out = out.concat(walk(full));
    } else if (e.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

const files = walk(dist);
const broken = [];
let checked = 0;

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const raw = m[1].split('#')[0].split('?')[0];
    if (!raw || raw.startsWith('//')) continue;
    checked++;
    const cand1 = path.join(dist, raw);
    const cand2 = path.join(dist, raw, 'index.html');
    if (!fs.existsSync(cand1) && !fs.existsSync(cand2)) {
      broken.push({ page: path.relative(dist, file), target: raw });
    }
  }
}

console.log(`Checked ${checked} internal links & assets across ${files.length} HTML pages. Broken: ${broken.length}`);
if (broken.length) {
  console.error(broken.slice(0, 25));
  process.exit(1);
}
