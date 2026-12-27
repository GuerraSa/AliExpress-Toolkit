// Reviews-tab check: short made-up reviews must keep loading on scroll. Runs in a hidden browser and never contacts AliExpress.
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

// Stand-in for AliExpress's review service: 3 pages of 20 one-line reviews.
const STUB = `
window.pages = [];
window.first = null;
window.GM_xmlhttpRequest = (o) => {
  const page = Number(new URL(o.url).searchParams.get('page'));
  pages.push(page);
  const review = { buyerEval: 100, buyerName: 'Test buyer', buyerCountry: 'US', evalDate: '01 Jan 2026', buyerFeedback: 'Works well.' };
  const responseText = JSON.stringify({ data: { totalPage: 3, totalNum: 60, evaViewList: Array(20).fill(review) } });
  setTimeout(() => { // an instant reply could beat the observer's first event and hide the stall
    o.onload({ responseText });
    if (page === 1) first = { top: document.getElementById('status').getBoundingClientRect().top, height: innerHeight };
  }, 300);
};
`;
const DRIVER = `
(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  await sleep(1000);
  for (let i = 0; i < 10; i++) { window.scrollTo(0, document.body.scrollHeight); await sleep(300); }
  await fetch('/result', { method: 'POST', body: JSON.stringify({ first, pages, reviews: document.querySelectorAll('.review').length }) });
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
const proc = spawn(browser, ['--headless=new', `--user-data-dir=${profile}`, '--window-size=1000,1000', url], { stdio: 'ignore' });
proc.on('error', (e) => { console.error(`Could not start the browser: ${e.message}`); gotResult(null); });
let result;
try {
  result = await Promise.race([posted, sleep(30000)]);
} finally {
  proc.kill('SIGKILL');
  server.close();
  server.closeAllConnections();
  await sleep(300);
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } // Windows keeps the files locked for a moment
  catch (e) { console.error(`Could not delete ${profile}: ${e.message}`); } // must not change the result
}

if (!result) { console.error('No result: the browser sent nothing usable within 30 seconds'); process.exit(2); }
const { first, pages, reviews } = result;
// The old code stalled only with the status line below the screen but inside the 1500px zone, so the check must start there.
if (!first || first.height < 800 || first.height > 1000 || first.top < first.height || first.top > first.height + 1500) {
  console.error('test setup wrong: after page 1 the status line must be 0 to 1500px below an 800 to 1000px high window. Measured:', first);
  process.exit(2);
}
console.log(`Window height: ${first.height}px, reviews shown: ${reviews} of 60, pages requested: ${JSON.stringify(pages)}`);
const ok = reviews === 60 && JSON.stringify(pages) === '[1,2,3]';
console.log(ok ? '✓ Reviews tab keeps loading' : '✗ Reviews tab did not load each page exactly once');
process.exit(ok ? 0 : 1);
