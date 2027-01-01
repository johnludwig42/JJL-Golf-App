import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { chrome, startServer } from './support/design-browser.js';
import { currentVersionBare } from './support/release-identity.js';
import { isNonNetworkRequestUrl } from './support/recovery-request-filter.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const report = readFileSync(new URL('../ledger-report/report.js', import.meta.url), 'utf8');
const strokePlay = readFileSync(new URL('../ledger-report/stroke-play.js', import.meta.url), 'utf8');

function theadBlocks(source) {
  return [...source.matchAll(/<thead\b[\s\S]*?<\/thead>/g)].map(match => match[0]);
}

function assertColumnScopes(source, label) {
  for (const block of theadBlocks(source)) {
    for (const th of block.matchAll(/<th\b[^>]*>/g)) {
      assert.match(th[0], /\bscope="col"/, `${label} has a header without scope=col: ${th[0]}`);
    }
  }
}

function luminance(hex) {
  const rgb = hex.match(/[0-9a-f]{2}/gi).map(value => parseInt(value, 16) / 255);
  const linear = rgb.map(value => value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrast(first, second) {
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

test('AC-A1/A2: all Classic and index thead headers declare column scope', () => {
  for (const selector of ['score-grid', 'leader-table', 'hole-grid-course']) {
    const table = html.match(new RegExp(`<table[^>]*class="[^"]*\\b${selector}\\b[^"]*"[\\s\\S]*?<\\/table>`))?.[0];
    assert.ok(table, `missing ${selector}`);
    assertColumnScopes(table, selector);
  }
  assertColumnScopes(html, 'index.html');
});

test('S1 generated tables declare column and first-body row scopes', () => {
  assertColumnScopes(app, 'app.js');
  assertColumnScopes(report, 'ledger-report/report.js');
  assertColumnScopes(strokePlay, 'ledger-report/stroke-play.js');
  for (const source of [app, report, strokePlay]) {
    for (const block of source.matchAll(/<tbody\b[\s\S]*?<\/tbody>/g)) {
      for (const row of block[0].matchAll(/<tr\b[^>]*>\s*<th\b[^>]*>/g)) {
        assert.match(row[0], /\bscope="(?:row|rowgroup)"/);
      }
    }
  }
});

test('AC-A3: Classic keeps the player body cell as td and retains one Play controller', () => {
  // Bound the check to the Classic score grid row builder. An unbounded lazy match
  // across the whole of app.js proves nothing — it finds some unrelated cell later
  // in the file and passes (or fails) for the wrong reason.
  const start = app.indexOf('function buildTeamGroupedScoreGridRows');
  assert.ok(start > -1, 'buildTeamGroupedScoreGridRows not found');
  const end = app.indexOf('\nfunction ', start + 1);
  const builder = app.slice(start, end > -1 ? end : undefined);

  // The player row must open with a td, not a th. Converting it to th would break
  // the Player Mode layout override at style.css:706. This is the OD-A1 boundary.
  assert.match(builder, /<tr class="\$\{canEdit[\s\S]*?<td><button type="button" class="player-detail-trigger score-player-name"/);

  // The only th this builder emits is the team group heading.
  const headers = [...builder.matchAll(/<th\b[^>]*>/g)].map(match => match[0]);
  assert.deepEqual(headers, ['<th colspan="4" scope="rowgroup">']);

  // Both input modes still render through one Play controller.
  assert.match(app, /function renderPlayerMode[\s\S]*?createPlayInputController/);
  assert.match(app, /renderPlayInputMode\(\{ match, tee, metrics, scoringHoles, hole \}\)/);
});

test('AC-A4: dark disabled content is distinct and meets contrast minimum', async () => {
  assert.ok(chrome, 'Set CHROME_PATH for the required accessibility browser tests.');
  const server = await startServer();
  const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox', '--disable-gpu'] });
  try {
    const page = await browser.newPage();
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
    await page.goto(`http://127.0.0.1:${server.address().port}/index.html?v=${currentVersionBare}`, { waitUntil: 'domcontentloaded' });
    const colors = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      return ['--color-content-disabled', '--color-content-secondary', '--color-surface-disabled'].map(name => style.getPropertyValue(name).trim());
    });
    assert.deepEqual(colors, ['#8f9e96', '#b7c6bd', '#27302b']);
    assert.notEqual(colors[0], colors[1]);
    assert.ok(contrast(colors[0], colors[2]) >= 3);
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('AC-A5: stat stepper hit area reaches 44px without changing the visible control', async () => {
  assert.ok(chrome, 'Set CHROME_PATH for the required accessibility browser tests.');
  const server = await startServer();
  const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox', '--disable-gpu'] });
  try {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${server.address().port}/index.html?v=${currentVersionBare}`, { waitUntil: 'domcontentloaded' });
    const measures = [];
    for (const width of [320, 375, 430]) {
      await page.setViewport({ width, height: 800, deviceScaleFactor: 1 });
      measures.push(await page.evaluate(() => {
        const score = document.querySelector('#score') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'score' }));
        // #score is a .panel (display:none) until its tab is selected; an unrendered
        // element measures 0 and its ::after computes to auto.
        score.classList.add('active');
        const button = score.querySelector('.stat-step-btn') || score.appendChild(Object.assign(document.createElement('button'), { className: 'stat-step-btn', textContent: '+' }));
        const visible = button.getBoundingClientRect();
        const hit = getComputedStyle(button, '::after');
        return { visibleWidth: visible.width, visibleHeight: visible.height, hitWidth: parseFloat(hit.width), hitHeight: parseFloat(hit.height) };
      }));
    }
    for (const measure of measures) {
      assert.ok(measure.hitWidth >= 44 && measure.hitHeight >= 44, JSON.stringify(measure));
    }
    const visible = measures.map(({ visibleWidth, visibleHeight }) => [visibleWidth, visibleHeight]);
    assert.deepEqual(visible[1], visible[0]);
    assert.deepEqual(visible[2], visible[0]);
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('AC-A7: instrument filter ignores synthetic data and blob URLs but not HTTP', () => {
  const recorded = ['data:image/svg+xml;base64,synthetic', 'blob:http://127.0.0.1/synthetic', 'https://example.invalid/asset']
    .filter(url => !isNonNetworkRequestUrl(url));
  assert.deepEqual(recorded, ['https://example.invalid/asset']);
});
