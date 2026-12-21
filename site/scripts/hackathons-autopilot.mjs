#!/usr/bin/env node
// Hackathon calendar autopilot.
// Pulls upcoming hackathons from public sources, skips ones already in
// library/hackathons.yml, and appends new ones to the end of the file.
//
// Run locally:   cd site && node scripts/hackathons-autopilot.mjs [--dry]
// Runs on GitHub: .github/workflows/hackathons-autopilot.yml (twice a week)
//
// Sources (all public pages or public JSON used by the sites themselves):
//   - Devpost        online hackathons with a real prize pool or many registrations
//   - Starfield Labs (ex-lablab.ai) live and upcoming online AI hackathons
//   - Cerebral Valley remote AI hackathons
//   - MLH            online and hybrid student hackathons
//
// Want another source? Add a function that returns normalized events and list it in SOURCES.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { load as loadYaml, dump } from 'js-yaml';
import { guessType } from '../src/lib/hack-type.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.resolve(here, '..', '..', 'library', 'hackathons.yml');
const DRY = process.argv.includes('--dry');
const MAX_NEW = Number(process.env.MAX_NEW ?? 25);
const UA = 'Mozilla/5.0 (compatible; ZeroHackKit-autopilot/1.0; +https://github.com/muhamed-kanapiya/zerohack-kit)';
const today = new Date().toISOString().slice(0, 10);
const soonest = new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10); // skip events ending in < 2 days
const latest = new Date(Date.now() + 365 * 864e5).toISOString().slice(0, 10); // skip far-future / misparsed dates

// ---------- helpers ----------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url, type = 'text') {
  const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: type === 'json' ? 'application/json' : 'text/html' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return type === 'json' ? res.json() : res.text();
}
const iso = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '');
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const strip = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
export function normUrl(u) {
  try {
    const x = new URL(u);
    return `${x.hostname.replace(/^www\./, '')}${x.pathname.replace(/\/+$/, '')}`.toLowerCase();
  } catch { return String(u).toLowerCase(); }
}
const normName = (n) => String(n).toLowerCase().replace(/[^a-z0-9а-яёәіңғүұқөһ]+/gi, ' ').trim();
// Looser key for spotting the same event listed under slightly different names.
const nameKey = (n) => normName(n).replace(/\b(20\d\d|hackathon|хакатон|the|a|global|edition)\b/g, ' ').replace(/\b0+(\d)/g, '$1').replace(/\s+/g, ' ').trim();
const days = (a, b) => Math.abs(new Date(a) - new Date(b)) / 864e5;
function sameEvent(a, b) {
  if (normUrl(a.url) === normUrl(b.url)) return true;
  const ka = nameKey(a.name), kb = nameKey(b.name);
  if (ka.length < 5 || kb.length < 5) return ka === kb;
  const within = (x, y) => x.start && y.start && x.start <= y.start && y.end <= x.end; // y happens inside x
  const close = !a.end || !b.end || days(a.end, b.end) <= 10 || within(a, b) || within(b, a);
  if (!close) return false;
  if (ka === kb || ka.startsWith(kb) || kb.startsWith(ka)) return true;
  const ta = new Set(ka.split(' ').filter((w) => w.length > 1)), tb = new Set(kb.split(' ').filter((w) => w.length > 1));
  const common = [...ta].filter((w) => tb.has(w)).length;
  return common >= 3 && common / Math.min(ta.size, tb.size) >= 0.6;
}
export { sameEvent };

const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
// Parses "Oct 27 - Dec 22, 2026", "Jan 10 – 12, 2027", "Dec 14 – 22", "Nov 30, 2026 – Jan 31, 2027"
export function parseRange(text, now = new Date()) {
  const parts = text.split(/\s+[-–—]\s+/);
  const P = (s) => {
    const m = s.trim().match(/^(?:([A-Za-z]{3})[a-z]*\s+)?(\d{1,2})(?:,\s*(\d{4}))?$/);
    return m ? { mon: m[1] ? MONTHS[m[1].toLowerCase()] : undefined, day: Number(m[2]), year: m[3] ? Number(m[3]) : undefined } : null;
  };
  const a = P(parts[0]);
  const b = parts[1] ? P(parts[1]) : a;
  if (!a || !b || a.mon === undefined) return null;
  if (b.mon === undefined) b.mon = a.mon;
  let endYear = b.year ?? a.year;
  if (!endYear) {
    // No year: pick the year that puts the end closest to now (events are live or upcoming).
    endYear = now.getUTCFullYear();
    if (Date.UTC(endYear, b.mon, b.day) < Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - 200 * 864e5) endYear++;
  }
  const startYear = a.year ?? (a.mon > b.mon ? endYear - 1 : endYear);
  const d = (y, m, dd) => new Date(Date.UTC(y, m, dd)).toISOString().slice(0, 10);
  return { start: d(startYear, a.mon, a.day), end: d(endYear, b.mon, b.day) };
}

// ---------- sources ----------
async function devpost() {
  const out = [];
  for (let page = 1; page <= 25; page++) {
    const d = await get(`https://devpost.com/api/hackathons?status[]=upcoming&status[]=open&order_by=deadline&page=${page}`, 'json');
    for (const h of d.hackathons ?? []) {
      if (h.invite_only || h.displayed_location?.location !== 'Online') continue;
      const prize = Number(strip(h.prize_amount ?? '').replace(/[^0-9]/g, '')) || 0;
      if (prize < 5000 && (h.registrations_count ?? 0) < 1000) continue; // keep the calendar useful, not noisy
      const r = parseRange(h.submission_period_dates ?? '');
      if (!r) continue;
      out.push({
        name: h.title.trim(), url: h.url, ...r, format: 'online', location: 'Online', audience: 'all',
        prize: prize ? `$${prize.toLocaleString('en-US')}` : undefined,
        tags: (h.themes ?? []).map((t) => t.name.replace('Machine Learning/AI', 'AI')).slice(0, 3),
        source: 'devpost',
      });
    }
    if (!d.hackathons?.length || page * (d.meta?.per_page ?? 9) >= (d.meta?.total_count ?? 0)) break;
    await sleep(400);
  }
  return out;
}

async function starfield() {
  const html = await get('https://starfieldlabs.ai/ai-hackathons');
  const out = [];
  for (const card of html.match(/<article[\s\S]*?<\/article>/g) ?? []) {
    const href = card.match(/href="(\/ai-hackathons\/[^"#?]+)"/)?.[1];
    if (!href) continue;
    const bits = strip(card.replace(/<\/(?:p|h\d|span|div|li|dt|dd)>/g, '|')).split('|').map((s) => s.trim()).filter(Boolean);
    if (bits.includes('Ended')) continue;
    const dateText = bits.find((b) => /^[A-Z][a-z]{2} \d{1,2}(, \d{4})? [-–] /.test(b));
    const r = dateText && parseRange(dateText);
    if (!r) continue;
    const prizeIdx = bits.findIndex((b) => /^(Prize pool|Top prize)$/.test(b));
    out.push({
      name: bits[0], url: `https://starfieldlabs.ai${href}`, ...r,
      format: bits.includes('Online') ? 'online' : 'hybrid', location: bits.includes('Online') ? 'Online' : '',
      audience: 'all', prize: prizeIdx >= 0 ? bits[prizeIdx + 1] : undefined, tags: ['AI'], source: 'starfield',
    });
  }
  return out;
}

async function cerebralValley() {
  const out = [];
  const since = new Date().toISOString();
  for (let offset = 0; offset < 3000; offset += 100) {
    const d = await get(`https://api.cerebralvalley.ai/v1/public/event/pull?approved=true&limit=100&offset=${offset}&startDateTime=${encodeURIComponent(since)}`, 'json');
    for (const e of d.events ?? []) {
      const remote = /remote|online|virtual/i.test(`${e.location} ${e.city}`);
      if (e.type !== 'HACKATHON' || !remote || !/\bhack/i.test(e.name)) continue;
      out.push({
        name: e.name.trim(), url: e.url.split('?')[0], start: iso(e.startDateTime), end: iso(e.endDateTime ?? e.startDateTime),
        format: 'online', location: 'Online', audience: 'all', tags: ['AI'], source: 'cerebral-valley',
      });
    }
    if ((d.events ?? []).length < 100) break;
    await sleep(300);
  }
  return out;
}

async function mlh() {
  const y = new Date().getUTCFullYear();
  const out = [];
  for (const season of [y, y + 1]) {
    let html;
    try { html = await get(`https://www.mlh.com/seasons/${season}/events`); } catch { continue; }
    for (const block of html.split('itemType="https://schema.org/Event"').slice(1)) {
      const meta = (p) => block.match(new RegExp(`itemProp="${p}" content="([^"]*)"`))?.[1];
      const mode = meta('eventAttendanceMode') ?? '';
      if (!/Online|Mixed/.test(mode)) continue;
      const name = decode(block.match(/<h4[^>]*>([\s\S]*?)<\/h4>/)?.[1]?.replace(/<[^>]+>/g, '') ?? '').trim();
      const url = meta('url');
      if (!name || !url) continue;
      const city = decode(block.match(/itemProp="name">([^<]*)/)?.[1] ?? '');
      out.push({
        name, url, start: iso(meta('startDate')), end: iso(meta('endDate')),
        format: /Online/.test(mode) ? 'online' : 'hybrid', location: /Online/.test(mode) ? 'Online' : city,
        audience: 'students', tags: ['MLH', 'students'], source: 'mlh',
      });
    }
  }
  return out;
}

// hackathon.kz: Kazakhstan hackathon catalog with a public JSON API.
const KZ_CITY = { 'Алматы': 'Almaty', 'Астана': 'Astana', 'Шымкент': 'Shymkent', 'Караганда': 'Karaganda', 'Талдыкорган': 'Taldykorgan', 'Актобе': 'Aktobe', 'Атырау': 'Atyrau', 'Павлодар': 'Pavlodar', 'Семей': 'Semey', 'Тараз': 'Taraz', 'Туркестан': 'Turkistan', 'Уральск': 'Oral', 'Усть-Каменогорск': 'Oskemen', 'Кызылорда': 'Kyzylorda', 'Костанай': 'Kostanay', 'Кокшетау': 'Kokshetau', 'Петропавловск': 'Petropavl', 'Конаев': 'Konaev', 'Каскелен': 'Kaskelen', 'Жезказган': 'Zhezkazgan' };
const KZ_THEME = { AI: 'AI', 'Разработка': 'dev', 'Стартапы': 'startups', 'Робототехника': 'robotics', 'Геймдев': 'gamedev', 'Кибербезопасность': 'security', 'Веб': 'web', 'Данные': 'data', 'Мобильная разработка': 'mobile', 'Социальные проекты': 'social good', 'Дроны': 'drones', 'Бизнес': 'business', 'Инженерия': 'engineering', 'Алгоритмы': 'algorithms', 'No-code': 'no-code', 'Наука': 'science', 'Право': 'law' };
async function hackathonKz() {
  const out = [];
  for (let offset = 0; offset < 500; offset += 50) {
    const page = await get(`https://api.hackathon.kz/api/events?limit=50&offset=${offset}`, 'json');
    const list = Array.isArray(page) ? page : page.items ?? page.events ?? [];
    for (const e of list) {
      if (e.type !== 'хакатон' || !e.url || !e.end) continue;
      const th = e.themes ?? [];
      const school = th.includes('Школьникам'); const uni = th.includes('Студентам');
      const city = KZ_CITY[e.city] ?? e.city;
      const kz = !e.online || /казахстан|kazakhstan|qazaq/i.test(e.title);
      out.push({
        name: e.title.trim(), url: e.url, start: e.start ?? '', end: e.end, deadline: e.deadline && e.deadline > today ? e.deadline : undefined,
        format: e.online ? 'online' : 'in-person', location: e.online ? 'Online' : `${city}, Kazakhstan`,
        audience: school && !uni ? 'high-school' : uni ? 'students' : 'all',
        prize: e.prize && !/^[—-]$/.test(e.prize.trim()) ? e.prize.trim() : undefined,
        tags: [...new Set([...(kz ? ['Kazakhstan'] : []), ...th.map((x) => KZ_THEME[x]).filter(Boolean)])].slice(0, 5),
        source: 'hackathon.kz',
      });
    }
    if (list.length < 50) break;
    await sleep(300);
  }
  return out;
}

// artificial.kz: Kazakhstan AI community events; event pages carry schema.org Event JSON-LD.
async function artificialKz() {
  const html = await get('https://artificial.kz/en/network/events/');
  const urls = [...new Set([...html.matchAll(/"url": ?"(https:\/\/artificial\.kz\/en\/events\/[^"]+)"/g)].map((m) => m[1]))];
  const out = [];
  for (const u of urls.slice(0, 60)) {
    let page; try { page = await get(u); } catch { continue; }
    await sleep(250);
    for (const m of page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      let j; try { j = JSON.parse(m[1]); } catch { continue; }
      for (const e of j['@graph'] ?? [j]) {
        if (e['@type'] !== 'Event') continue;
        if (!/hack|jam|хакатон|championship|робокон|robocon/i.test(`${e.name} ${e.description ?? ''}`.slice(0, 300))) continue;
        const online = /Online/.test(e.eventAttendanceMode ?? ''); const mixed = /Mixed/.test(e.eventAttendanceMode ?? '');
        const addr = e.location?.address ?? e.location?.containedInPlace?.address ?? {};
        const city = addr.addressLocality;
        out.push({
          name: e.name.trim(), url: e.offers?.url || e.url || u, start: (e.startDate ?? '').slice(0, 10), end: (e.endDate ?? e.startDate ?? '').slice(0, 10),
          format: online ? 'online' : mixed ? 'hybrid' : 'in-person', location: online ? 'Online' : city ? `${city}, Kazakhstan` : 'Kazakhstan',
          audience: 'all', tags: ['Kazakhstan', 'AI'], source: 'artificial.kz',
        });
      }
    }
  }
  return out;
}

const SOURCES = { 'hackathon.kz': hackathonKz, 'artificial.kz': artificialKz, devpost, starfield, 'cerebral-valley': cerebralValley, mlh };

// ---------- main ----------
async function main() {
  const raw = fs.readFileSync(FILE, 'utf8');
  const existing = loadYaml(raw) ?? [];
  const known = [...existing];

  const found = [];
  const report = [];
  for (const [name, fn] of Object.entries(SOURCES)) {
    try {
      const list = await fn();
      report.push(`${name}: ${list.length} found`);
      found.push(...list);
    } catch (err) {
      report.push(`${name}: failed (${err.message})`);
    }
  }

  const fresh = [];
  for (const h of found.sort((a, b) => a.start.localeCompare(b.start))) {
    if (!h.end || h.end < soonest || h.start > latest) continue;
    if (known.some((k) => sameEvent(k, h))) continue;
    known.push(h);
    fresh.push(h);
    if (fresh.length >= MAX_NEW) break;
  }

  const block = fresh.map((h) => {
    const entry = { name: h.name, url: h.url, start: h.start, end: h.end, deadline: h.deadline, type: guessType(h.name, h.tags), format: h.format, location: h.location || undefined, audience: h.audience, prize: h.prize, tags: h.tags?.length ? h.tags : undefined, added: today, source: h.source };
    Object.keys(entry).forEach((k) => entry[k] === undefined && delete entry[k]);
    return dump([entry], { lineWidth: 200, flowLevel: 2, quotingType: '"' }).replace(/^(\s+)(start|end|deadline|added): '(\d{4}-\d{2}-\d{2})'$/gm, '$1$2: $3');
  }).join('\n');

  report.push(`new: ${fresh.length}`);
  console.log(report.join('\n'));
  for (const h of fresh) console.log(`  + ${h.start} ${h.name} (${h.source})`);

  if (fresh.length && !DRY) fs.writeFileSync(FILE, `${raw.replace(/\s*$/, '')}\n\n${block}`);
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Hackathons autopilot\n\n${report.map((r) => `- ${r}`).join('\n')}\n\n${fresh.map((h) => `- ${h.start} [${h.name}](${h.url}) · ${h.source}`).join('\n')}\n`);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) main();
