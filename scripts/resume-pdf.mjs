#!/usr/bin/env node
/*
 * Regenerates public/Salman-Ahmad-Resume.pdf from the built /resume/ page.
 *
 *   npm run build && npm run resume:pdf
 *
 * The PDF is printed from the same page as /resume/, which is generated from
 * src/content/*, so it says what the site says. It is still a committed file,
 * though: re-run this after ANY change to src/content, or the PDF drifts from
 * the site (which is how the previous resume.pdf ended up carrying claims the
 * site had already corrected).
 *
 * No dependencies: a tiny static server over out/ plus the locally installed
 * Chrome or Edge in headless mode. Set CHROME_PATH to use a specific browser.
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { join, extname, resolve } from 'node:path';

const root = resolve('out');
const target = resolve('public', 'Salman-Ahmad-Resume.pdf');

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));

if (!existsSync(join(root, 'resume', 'index.html'))) {
  console.error('out/resume/index.html not found. Run `npm run build` first.');
  process.exit(1);
}
if (!browser) {
  console.error('No Chrome/Edge found. Set CHROME_PATH to a Chromium-based browser.');
  process.exit(1);
}

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.avif': 'image/avif', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain',
};

const server = createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let file = join(root, path);
    if (!file.startsWith(root)) throw new Error('outside root');
    if ((await stat(file).catch(() => null))?.isDirectory()) file = join(file, 'index.html');
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-pdf-header-footer',
    '--virtual-time-budget=8000',
    `--print-to-pdf=${target}`,
    `http://127.0.0.1:${port}/resume/`,
  ];
  execFile(browser, args, (err) => {
    server.close();
    if (err) {
      console.error('PDF generation failed:', err.message);
      process.exit(1);
    }
    console.log(`Wrote ${target}`);
  });
});
