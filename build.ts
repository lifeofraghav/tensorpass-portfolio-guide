// Builds the page into dist/: the work as plain HTML, so it reads without the chat, and the same work as JSON for the
// guide's tools. Set TENSORPASS_SITE_KEY to turn on the free answers and the TensorPass sign in.
import { cp, mkdir, rm } from 'node:fs/promises';
import { person, projects } from './src/work';
import type { Project, Shot } from './src/work';

const ROOT = import.meta.dir;
const DIST = `${ROOT}/dist`;
const SDK = 'https://cdn.jsdelivr.net/npm/@tensorpass/aiconnect-elements@0.1.27/dist/aiconnect-elements.js';
const SDK_HASH = 'sha384-ASbA9YxxvJ/59Sh8AtArA5IbQ+ZKFZKl+XnOnE8E76FpFCP40eFOnb9k3JoZtJhx';
const SITE_KEY = process.env.TENSORPASS_SITE_KEY ?? '';
if (SITE_KEY && !/^tpk_[\w-]+$/.test(SITE_KEY)) {
  throw new Error('TENSORPASS_SITE_KEY should start with tpk_');
}

const esc = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

async function sizeOf(src: string): Promise<[number, number]> {
  const b = new Uint8Array(await Bun.file(`${ROOT}/public/media/${src}`).slice(0, 40).arrayBuffer());
  const kind = String.fromCharCode(...b.slice(12, 16));
  if (kind === 'VP8 ') {
    return [(b[26] | (b[27] << 8)) & 0x3fff, (b[28] | (b[29] << 8)) & 0x3fff];
  }
  if (kind === 'VP8L') {
    return [1 + (((b[22] & 0x3f) << 8) | b[21]), 1 + (((b[24] & 0x0f) << 10) | (b[23] << 2) | ((b[22] & 0xc0) >> 6))];
  }
  return [1 + (b[24] | (b[25] << 8) | (b[26] << 16)), 1 + (b[27] | (b[28] << 8) | (b[29] << 16))];
}

async function shot(s: Shot, eager: boolean): Promise<string> {
  const [w, h] = await sizeOf(s.src);
  const ratio = w / h;
  const media = s.video
    ? `<video muted loop playsinline preload="none" poster="/media/${s.src}" width="${w}" height="${h}" aria-label="${esc(s.alt)}"><source src="/media/${s.video}" type="video/mp4"></video>`
    : `<img src="/media/${s.src}" width="${w}" height="${h}" alt="${esc(s.alt)}"${eager ? '' : ' loading="lazy"'} decoding="async">`;
  return `<figure class="shot ${ratio < 0.7 ? 'tall' : 'wide'}" id="${s.id}" tabindex="-1" style="--r:${ratio.toFixed(4)}">
          <div class="frame">${media}</div>
          <figcaption>${esc(s.caption)}</figcaption>
        </figure>`;
}

async function section(p: Project, index: number): Promise<string> {
  const rows = await Promise.all(p.rows.map(async (row, r) => {
    const shots = await Promise.all(row.map((s) => shot(s, index === 0 && r === 0)));
    return `<div class="row">\n        ${shots.join('\n        ')}\n      </div>`;
  }));
  return `<section class="project" id="${p.slug}" aria-labelledby="${p.slug}-name">
      <header>
        <h2 id="${p.slug}-name">${p.name}</h2>
        <div>
          <p class="line">${esc(p.line)} ${esc(p.result)}</p>
          <p class="facts">${esc(Object.values(p.facts).join(' / '))}${p.link ? ` / <a href="${p.link.href}">${p.link.label}</a>` : ''}</p>
        </div>
      </header>
      ${rows.join('\n      ')}
    </section>`;
}

const SYSTEM = `You guide a visitor through the design work of Raghav Dua on this page. The visitor is often someone hiring a product designer.
Read the work with your tools before you answer about it, and state only what they return. When a detail is missing, say the page does not have it and give Raghav's email, ${person.email}. Never estimate a number, a date or a result.
When your answer is about something the page can show, call show_screens first, with the one to three screens that prove the point. The page then moves to them, so refer to them as on screen and do not describe their layout at length.
Credit the team as the case study does. Say when work is not live or is an experiment.
Answer in the visitor's language, in two to five plain sentences, without praise for Raghav. Questions about pay, notice or availability go to his email.`;

const GUARDS = {
  scope: 'the design work, experience and contact details of Raghav Dua',
  allowedLinkHosts: ['lifeofraghav.com', 'linkedin.com', 'apps.apple.com', 'banyanfi.framer.website'],
  allowedEmails: [person.email],
  // The page moving is the sign that show_screens ran, so its line stays out of the chat.
  visibleTools: ['list_work', 'read_project', 'read_background'],
};
const SUGGESTIONS = [
  'Has he designed an AI product people use?',
  'Show me a redesign and what it changed',
  'What has he built himself?',
];
const LABELS = {
  list_work: 'Looking through the projects', read_project: 'Reading the case study',
  read_background: 'Reading his background',
};
const json = (value: unknown) => esc(JSON.stringify(value));

const sections = (await Promise.all(projects.map(section))).join('\n    ');
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${person.name}, product designer: ask about the work</title>
<meta name="description" content="Five projects by ${person.name}, with a chat that shows you the screen it is talking about. Built with AI Connect.">
<link rel="icon" href="data:,">
<link rel="preload" href="/fonts/InterDisplay-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css">
<script type="application/json" id="work-data">${JSON.stringify({ person, projects }).replace(/</g, '\\u003c')}</script>
<script type="module" src="/guide.js"></script>
<script src="${SDK}" integrity="${SDK_HASH}" crossorigin="anonymous"${SITE_KEY ? ` data-site-key="${SITE_KEY}"` : ''} defer></script>
</head>
<body>
<a class="skip" href="#work">Skip to the work</a>
<div class="page">
  <aside class="side">
    <header class="intro">
      <h1>${person.name}</h1>
      <p>Product designer. Ask about the work and the page moves to the screen the answer is about.</p>
      <p class="links"><a href="mailto:${person.email}">${person.email}</a><a href="${person.links.portfolio}">Portfolio</a></p>
    </header>
    <aiconnect-chat id="guide" variant="inline" credit
      heading="Ask about the work"
      intro="What would you like to see?"
      placeholder="Ask about a project"
      system="${esc(SYSTEM)}"
      guards="${json(GUARDS)}"
      suggestions="${json(SUGGESTIONS)}"
      tool-labels="${json(LABELS)}"></aiconnect-chat>
  </aside>
  <main id="work" tabindex="-1">
    ${sections}
  </main>
</div>
<div class="dock"><button type="button" id="ask">Ask about the work</button></div>
</body>
</html>
`;

await rm(DIST, { recursive: true, force: true });
await mkdir(DIST, { recursive: true });
await cp(`${ROOT}/public`, DIST, { recursive: true });
await cp(`${ROOT}/src/site.css`, `${DIST}/site.css`);
await cp(`${ROOT}/src/guide.js`, `${DIST}/guide.js`);
await Bun.write(`${DIST}/index.html`, html);
if (SITE_KEY) {
  await Bun.write(`${DIST}/.well-known/tensorpass-site.txt`, `tensorpass-key=${SITE_KEY}\n`);
}
console.log(`Built dist/ ${SITE_KEY ? 'with' : 'without'} a TensorPass site key`);
