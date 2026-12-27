// Reviews-tab check: short made-up reviews must keep loading on scroll, and an empty page must stop, offer a retry, and be skipped if it stays empty. Runs in a hidden browser and never contacts AliExpress.
// Run with: node reviews-check.mjs [path/to/other.user.js]   (needs Node 22+ and Chrome, Brave or Edge; set CHROME=/path/to/browser to choose)
// Exit codes: 0 = all reviews loaded, 1 = they did not, 2 = the check itself could not run properly.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BROWSERS = [ // same list as live-check.mjs, which can't be imported: importing it starts the live run
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
];
const browser = BROWSERS.find((p) => p && existsSync(p));
if (!browser) { console.error('No Chrome-type browser found. Set CHROME=/path/to/browser'); process.exit(2); }

let userscript;
try {
  userscript = readFileSync(process.argv[2] || new URL('./aliexpress-toolkit.user.js', import.meta.url), 'utf8');
} catch (e) { console.error(`Could not read the userscript: ${e.message}`); process.exit(2); }

// Stand-in for AliExpress's review service: 5 pages of 20 one-line reviews. Page 3 is empty the first time, page 4 always.
const STUB = `
window.pages = [];
window.first = null;
window.GM_xmlhttpRequest = (o) => {
  const page = Number(new URL(o.url).searchParams.get('page'));
  const empty = page === 4 || (page === 3 && !pages.includes(3));
  pages.push(page);
  const review = { buyerEval: 100, buyerName: 'Test buyer', buyerCountry: 'US', evalDate: '01 Jan 2026', buyerFeedback: 'Works well.' };
  const responseText = JSON.stringify({ data: { totalPage: 5, totalNum: 80, evaViewList: empty ? [] : Array(20).fill(review) } });
  // two frames first: a reply that beats the observer's first event would hide the stall
  requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => {
    o.onload({ responseText });
    if (page === 1) first = { top: document.getElementById('status').getBoundingClientRect().top, height: innerHeight };
  }, 200)));
};
`;
const DRIVER = `
(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  await sleep(1000);
  const scroll = async () => { for (let i = 0; i < 10; i++) { window.scrollTo(0, document.body.scrollHeight); await sleep(300); } };
  await scroll();
  const stops = [];
  for (let i = 0; i < 2; i++) { stops.push(pages.at(-1)); document.getElementById('status').click(); await scroll(); }
  await fetch('/result', { method: 'POST', body: JSON.stringify({ first, pages, stops, reviews: document.querySelectorAll('.review').length }) });
})();
`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let gotResult;
const posted = new Promise((r) => { gotResult = r; });
const server = createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/result') {
    let body = '';
    for await (const chunk of req) body += chunk;
    res.end();
    try { gotResult(JSON.parse(body)); } catch { gotResult(null); } // a throw here would skip the clean-up below
  } else if (req.url === '/page.js') {
    res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
    res.end([STUB, userscript, DRIVER].join('\n'));
  } else {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end('<!doctype html><script src="/page.js"></script>');
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));

const profile = mkdtempSync(join(tmpdir(), 'aetk-'));
const url = `http://127.0.0.1:${server.address().port}/item/1.html#aetk-reviews`;
let proc, result;
try {
  proc = spawn(browser, ['--headless=new', `--user-data-dir=${profile}`, '--window-size=1000,1000', url], { stdio: 'ignore' });
  proc.on('error', (e) => { console.error(`Could not start the browser: ${e.message}`); gotResult(null); });
  result = await Promise.race([posted, sleep(30000)]);
} catch (e) { // on Windows, spawn throws for a file that is not a program
  console.error(`Could not start the browser: ${e.message}`);
} finally {
  proc?.kill('SIGKILL');
  server.close();
  server.closeAllConnections();
  for (let i = 1; i <= 50; i++) { // Windows can keep the files locked for several seconds, and rmSync's own maxRetries doesn't wait for that
    await sleep(300);
    try { rmSync(profile, { recursive: true, force: true }); break; }
    catch (e) { if (i === 50) console.error(`Could not delete ${profile}: ${e.message}`); } // must not change the result
  }
}

if (!result) { console.error('No usable result from the browser (it gets 30 seconds)'); process.exit(2); }
const { first, pages, stops, reviews } = result;
// The old code stalled only with the status line below the screen but inside the 1500px zone, so the check must start there.
if (!first || first.height < 800 || first.height > 1000 || first.top < first.height || first.top > first.height + 1500) {
  console.error('test setup wrong: after page 1 the status line must be 0 to 1500px below an 800 to 1000px high window. Measured:', first);
  process.exit(2);
}
console.log(`Window height: ${first.height}px, reviews shown: ${reviews} of 80, pages requested: ${JSON.stringify(pages)}, stopped at: ${JSON.stringify(stops)}`);
const ok = reviews === 80 && JSON.stringify(stops) === '[3,4]' && JSON.stringify(pages) === '[1,2,3,3,4,4,5]';
console.log(ok ? '✓ Reviews tab keeps loading' : '✗ Expected 80 reviews, pages [1,2,3,3,4,4,5] and stops at [3,4]');
process.exit(ok ? 0 : 1);
