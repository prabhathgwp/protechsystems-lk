import fs from 'node:fs/promises';
import path from 'node:path';

const HOST = 'protechsystems.lk';
const KEY = 'a7f3c9d14e2b8056f41a9c3e7b2d8041';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_FILE = path.join(process.cwd(), 'dist', 'sitemap-0.xml');

async function submitIndexNow() {
  let xml;
  try {
    xml = await fs.readFile(SITEMAP_FILE, 'utf8');
  } catch {
    console.error('dist/sitemap-0.xml not found. Run npm run build first.');
    process.exit(1);
  }

  const urls = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1]);
  if (!urls.length) {
    console.log('No URLs found in sitemap.');
    return;
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  console.log(`Submitting ${urls.length} URLs to IndexNow...`);
  const res = await fetch('https://api.indexnow.org/IndexNow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  console.log(`IndexNow response: HTTP ${res.status}`);
  if (!res.ok && res.status !== 202) {
    const body = await res.text();
    console.error(body);
    process.exit(1);
  }
}

submitIndexNow();
