import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';
import sharp from 'sharp';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const LOGO_SRC = path.join(ROOT, 'src', 'assets', 'logo.jpg');

async function generatePwaIcons() {
  const iconsDir = path.join(DIST, 'icons');
  await fs.mkdir(iconsDir, { recursive: true });

  await sharp(LOGO_SRC).resize(192, 192).png({ compressionLevel: 9 }).toFile(path.join(iconsDir, 'icon-192.png'));
  await sharp(LOGO_SRC).resize(512, 512).png({ compressionLevel: 9 }).toFile(path.join(iconsDir, 'icon-512.png'));

  // Maskable icon with 20% safe-zone black background padding
  const inner = await sharp(LOGO_SRC).resize(400, 400).png().toBuffer();
  await sharp({
    create: { width: 512, height: 512, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 1 } },
  })
    .composite([{ input: inner, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(iconsDir, 'icon-maskable-512.png'));

  console.log('[postbuild] Generated PWA icons (192, 512, maskable-512) in dist/icons/');
}

function runPagefind() {
  console.log('[postbuild] Indexing static site with Pagefind...');
  execSync('npx pagefind --site dist --exclude-selectors "[data-ad-container]"', {
    stdio: 'inherit',
    cwd: ROOT,
  });
}

async function listHtmlFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === '_astro') continue;
      files.push(...(await listHtmlFiles(full)));
    } else if (entry.name.endsWith('.html')) {
      files.push(full);
    }
  }
  return files;
}

function sha256(content) {
  return `'sha256-${crypto.createHash('sha256').update(content, 'utf8').digest('base64')}'`;
}

function buildCspForHtml(html, relPath) {
  const scriptHashes = new Set();
  const scriptRe = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = scriptRe.exec(html)) !== null) {
    const attrs = match[1] || '';
    const body = match[2] || '';
    if (/\bsrc\s*=/i.test(attrs)) continue;
    if (/type\s*=\s*["']application\/ld\+json["']/i.test(attrs)) continue;
    if (body.length > 0) scriptHashes.add(sha256(body));
  }

  const adsEnabled = /data-ads-enabled="true"/i.test(html);
  const hasGa4 = /data-ga4-id="G-[A-Z0-9]+"/i.test(html);
  const isContact = relPath.replace(/\\/g, '/').endsWith('contact/index.html');
  const isSearch = relPath.replace(/\\/g, '/').endsWith('search/index.html');

  const scriptSrc = ["'self'", ...scriptHashes];
  const styleSrc = ["'self'", "'unsafe-inline'"]; // Astro inlines critical CSS + small style attrs
  const imgSrc = ["'self'", 'data:'];
  const connectSrc = ["'self'"];
  const frameSrc = ["'none'"];

  if (isSearch) {
    scriptSrc.push("'wasm-unsafe-eval'");
  }
  if (isContact) {
    frameSrc.length = 0;
    frameSrc.push("'self'", 'https://www.openstreetmap.org');
    connectSrc.push('https://api.web3forms.com', 'https://formspree.io');
  }
  if (hasGa4) {
    scriptSrc.push('https://www.googletagmanager.com');
    connectSrc.push(
      'https://www.google-analytics.com',
      'https://*.google-analytics.com',
      'https://*.analytics.google.com'
    );
    imgSrc.push('https://www.google-analytics.com', 'https://*.google-analytics.com');
  }
  if (adsEnabled) {
    scriptSrc.push(
      'https://pagead2.googlesyndication.com',
      'https://*.googlesyndication.com',
      'https://*.g.doubleclick.net',
      'https://tpc.googlesyndication.com',
      'https://*.google.com'
    );
    imgSrc.push(
      'https://pagead2.googlesyndication.com',
      'https://*.googlesyndication.com',
      'https://*.g.doubleclick.net',
      'https://tpc.googlesyndication.com',
      'https://*.google.com',
      'https://*.gstatic.com'
    );
    connectSrc.push(
      'https://pagead2.googlesyndication.com',
      'https://*.googlesyndication.com',
      'https://*.g.doubleclick.net',
      'https://*.google.com'
    );
    frameSrc.length = 0;
    frameSrc.push(
      "'self'",
      'https://googleads.g.doubleclick.net',
      'https://tpc.googlesyndication.com',
      'https://*.googlesyndication.com',
      'https://*.google.com'
    );
  }

  return [
    "default-src 'self'",
    `script-src ${Array.from(new Set(scriptSrc)).join(' ')}`,
    `style-src ${Array.from(new Set(styleSrc)).join(' ')}`,
    `img-src ${Array.from(new Set(imgSrc)).join(' ')}`,
    "font-src 'self' data:",
    `connect-src ${Array.from(new Set(connectSrc)).join(' ')}`,
    `frame-src ${Array.from(new Set(frameSrc)).join(' ')}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https://api.web3forms.com https://formspree.io mailto:",
    'upgrade-insecure-requests',
  ].join('; ');
}

async function injectCspHeaders() {
  const htmlFiles = await listHtmlFiles(DIST);
  for (const file of htmlFiles) {
    let html = await fs.readFile(file, 'utf8');
    // Remove any existing meta CSP before injecting fresh hash
    html = html.replace(/<meta\s+http-equiv="Content-Security-Policy"[^>]*>\s*/gi, '');
    const rel = path.relative(DIST, file);
    const csp = buildCspForHtml(html, rel);
    const metaTag = `<meta http-equiv="Content-Security-Policy" content="${csp}">`;
    html = html.replace(/<meta\s+charset="UTF-8"\s*\/?>/i, (m) => `${m}${metaTag}`);
    await fs.writeFile(file, html, 'utf8');
  }
  console.log(`[postbuild] Injected hashed Content-Security-Policy meta tags into ${htmlFiles.length} HTML files.`);
}

await generatePwaIcons();
runPagefind();
await injectCspHeaders();
