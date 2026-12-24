#!/usr/bin/env node
// Hackathon calendar autopilot.
// Pulls upcoming hackathons from public sources, skips ones already in
// library/hackathons.yml, and appends new ones to the end of the file.
//
// Run locally:   cd site && node scripts/hackathons-autopilot.mjs [--dry]
// Runs on GitHub: .github/workflows/hackathons-autopilot.yml (twice a week)
//
// Sources (all public pages or public JSON used by the sites themselves):
//   - hackathon.kz, artificial.kz   hackathons in Kazakhstan
//   - DoraHacks      the official RSS feed (newest hackathons, all formats)
//   - Devpost        online events with some traction, larger in-person ones
//   - Devfolio       online and in-person hackathons
//   - Starfield Labs (ex-lablab.ai) live and upcoming online AI hackathons
//   - Cerebral Valley AI hackathons
//   - MLH, Hack Club student and high-school hackathons
//   - ETHGlobal      flagship in-person hackathons
//   - HackerEarth, Unstop   online hackathons open to everyone (no hiring tests)
//   - Zindi, DrivenData     online data and AI competitions with prizes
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
const MAX_NEW = Number(process.env.MAX_NEW || 40);
const VERBOSE = process.argv.includes('--verbose');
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
const country = (c) => { try { return /^[A-Z]{2}$/.test(c ?? '') ? new Intl.DisplayNames('en', { type: 'region' }).of(c) : c; } catch { return c; } };
const cdata = (s) => (s ?? '').replace(/^<!\[CDATA\[|\]\]>$/g, '');
const usd = (n) => (n >= 50 ? `$${Number(n).toLocaleString('en-US')}` : undefined);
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
const STOP = new Set('of the and for with in on to by at from your ai'.split(' '));
function sameEvent(a, b) {
  if (normUrl(a.url) === normUrl(b.url)) return true;
  const ka = nameKey(a.name), kb = nameKey(b.name);
  if (ka.length < 5 || kb.length < 5) return ka === kb;
  const within = (x, y) => x.start && y.start && x.start <= y.start && y.end <= x.end; // y happens inside x
  const close = !a.end || !b.end || days(a.end, b.end) <= 10 || within(a, b) || within(b, a);
  if (!close) return false;
  if (ka === kb || ka.startsWith(`${kb} `) || kb.startsWith(`${ka} `)) return true;
  const words = (k) => new Set(k.split(' ').filter((w) => w.length > 1 && !STOP.has(w)));
  const ta = words(ka), tb = words(kb);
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
      if (h.invite_only) continue;
      const where = strip(h.displayed_location?.location ?? '');
      const format = where === 'Online' ? 'online' : /online|virtual/i.test(where) ? 'hybrid' : 'in-person';
      const prizeText = strip(h.prize_amount ?? '').replace(/^(\D)\s+/, '$1');
      const amount = Number(prizeText.replace(/[^0-9]/g, '')) || 0;
      const prize = /^[$€£]/.test(prizeText) ? amount : /^₹/.test(prizeText) ? amount / 88 : 0; // rough USD, only for filtering
      const regs = h.registrations_count ?? 0;
      // Keep the calendar useful, not noisy. New events are picked up later, once people join.
      if (format === 'in-person' ? prize < 2500 && regs < 40 : prize < 500 && regs < 100) continue;
      const r = parseRange(h.submission_period_dates ?? '');
      if (!r) continue;
      out.push({
        name: decode(h.title).trim(), url: h.url, ...r, format, location: where, audience: 'all',
        prize: amount >= 50 ? prizeText : undefined,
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
      if (e.type !== 'HACKATHON' || !/\bhack/i.test(e.name) || /kick-?off|midway|showcase|workshops?|finals?\b|info session|part 2|2-hour|fireside/i.test(e.name)) continue;
      const place = String((e.location === 'Other' ? e.venue : e.location) || e.city || '').trim();
      if (!remote && !place) continue;
      out.push({
        name: e.name.trim(), url: e.url.split('?')[0], start: iso(e.startDateTime), end: iso(e.endDateTime ?? e.startDateTime),
        format: remote ? 'online' : 'in-person', location: remote ? 'Online' : place, audience: 'all', tags: ['AI'], source: 'cerebral-valley',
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
      const name = decode(block.match(/<h4[^>]*>([\s\S]*?)<\/h4>/)?.[1]?.replace(/<[^>]+>/g, '') ?? '').trim();
      const url = meta('url');
      if (!name || !url) continue;
      const city = decode([meta('addressLocality'), meta('addressRegion'), country(meta('addressCountry'))].map((x) => x?.trim()).filter(Boolean).join(', '));
      out.push({
        name, url, start: iso(meta('startDate')), end: iso(meta('endDate')),
        format: /Offline/.test(mode) ? 'in-person' : /Mixed/.test(mode) ? 'hybrid' : 'online', location: /OnlineEvent/.test(mode) ? 'Online' : city,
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

// DoraHacks: official RSS feed with dates, prize and location for every event.
async function dorahacks() {
  const xml = await get('https://dorahacks.io/hackathon/feed.xml');
  const out = [];
  for (const [, it] of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const tag = (t) => cdata(it.match(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`))?.[1]);
    const attrs = (t) => Object.fromEntries([...(it.match(new RegExp(`<dh:${t}\\b([^>]*)`))?.[1] ?? '').matchAll(/(\w+)="([^"]*)"/g)].map((m) => [m[1], decode(m[2]).trim()]));
    const time = attrs('timeline'); const prize = attrs('prize'); const loc = attrs('location');
    const name = decode(tag('title')).trim();
    if (!time.end || time.status === 'Closed' || /\b(grants?|microgrants?)\b/i.test(name)) continue;
    const day = (x) => iso(Number(x) * 1000);
    const online = loc.form === 'Virtual';
    const amount = Number(prize.amount) || 0;
    out.push({
      name, url: tag('link'), start: day(Math.max(Number(time.start) || 0, Number(time.preRegister) || 0) || time.end), end: day(time.end),
      format: online ? 'online' : loc.form === 'IRL' ? 'in-person' : 'hybrid', location: online ? 'Online' : loc.name || loc.address || '',
      audience: 'all', prize: /USD/i.test(prize.token ?? '') ? usd(amount) : amount ? `${amount.toLocaleString('en-US')} ${prize.token}` : undefined,
      tags: [...it.matchAll(/<dh:tag>([^<]*)<\/dh:tag>/g)].map((m) => decode(m[1])).slice(0, 3), source: 'dorahacks',
    });
  }
  return out;
}

async function devfolio() {
  const out = [];
  for (let page = 1; page <= 6; page++) {
    const { result = [] } = await get(`https://api.devfolio.co/api/hackathons?filter=all&page=${page}`, 'json');
    const live = result.filter((h) => h.ends_at && iso(h.ends_at) >= soonest);
    for (const h of live) {
      const place = [h.city, h.state, h.country].filter(Boolean).join(', ') || h.location || '';
      if (/\bctf\b/i.test(h.name) || (!h.is_online && !place)) continue;
      out.push({
        name: h.name.trim(), url: `https://${h.hackathon_setting?.subdomain ?? h.slug}.devfolio.co/`, start: iso(h.starts_at), end: iso(h.ends_at),
        format: h.is_online ? 'online' : 'in-person', location: h.is_online ? 'Online' : place, audience: 'all',
        tags: (h.themes ?? []).map((t) => t.name).filter((t) => t !== 'No Restrictions').slice(0, 3), source: 'devfolio',
      });
    }
    if (!live.length) break; // sorted by date, the rest is over
    await sleep(500);
  }
  return out;
}

async function ethglobal() {
  const html = await get('https://ethglobal.com/events');
  const out = [];
  const MON = 'January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec';
  for (const m of html.matchAll(/href="(\/events\/[a-z0-9]+)"/g)) {
    const text = strip(html.slice(m.index, m.index + 9000).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/^[^>]*>/, ''));
    const x = text.match(new RegExp(`^(${MON}) (\\d{1,2}) (\\d{1,2}) \\w{3} — \\w{3} (ETHGlobal .+? (20\\d\\d)) (.+?) , (.+?) IRL Hackathon`));
    if (!x) continue;
    const r = parseRange(`${x[1].slice(0, 3)} ${x[2]} - ${x[3]}, ${x[5]}`);
    if (r) out.push({ name: x[4], url: `https://ethglobal.com${m[1]}`, ...r, format: 'in-person', location: `${x[6]}, ${x[7]}`, audience: 'all', tags: ['Ethereum', 'web3'], source: 'ethglobal' });
  }
  return out;
}

async function hackerearth() {
  const { response = [] } = await get('https://www.hackerearth.com/chrome-extension/events/', 'json');
  return response
    .filter((e) => /\/challenges\/hackathon\//.test(e.url) && !/hiring|developer|engineer|specialist|codequest/i.test(`${e.title} ${e.url}`))
    .map((e) => ({ name: e.title.trim(), url: e.url, start: iso(e.start_utc_tz.replace(' ', 'T')), end: iso(e.end_utc_tz.replace(' ', 'T')), format: 'online', location: 'Online', audience: 'all', source: 'hackerearth' }));
}

async function hackclub() {
  const list = await get('https://hackathons.hackclub.com/api/events/upcoming', 'json');
  return list.map((e) => ({
    name: e.name.trim(), url: e.website, start: iso(e.start), end: iso(e.end),
    format: e.virtual ? 'online' : e.hybrid ? 'hybrid' : 'in-person', location: e.virtual ? 'Online' : [e.city, e.country].filter(Boolean).join(', '),
    audience: 'high-school', tags: ['Hack Club', 'students'], source: 'hackclub',
  }));
}

// Unstop lists mostly campus events in India, so only take online ones that say they are global.
async function unstop() {
  const out = [];
  for (let page = 1; page <= 8; page++) {
    const { data } = await get(`https://unstop.com/api/public/opportunity/search-result?opportunity=hackathons&per_page=50&oppstatus=open&page=${page}`, 'json');
    for (const e of data?.data ?? []) {
      const about = `${e.title} ${strip(e.details ?? '').slice(0, 1500)}`;
      if (e.region !== 'online' || e.isPaid || (e.registerCount ?? 0) < 100 || /\bctf\b/i.test(e.title)) continue;
      if (!(e.filters ?? []).some((f) => f.name === 'All') || !/\b(global(ly)?|international|worldwide|across the world|around the world)\b/i.test(about) || /\bnational[- ]level\b/i.test(about)) continue;
      const cash = (e.prizes ?? []).reduce((a, x) => a + (x.cash || 0), 0); const cur = e.prizes?.[0]?.currencyCode;
      out.push({
        name: e.title.split(' | ')[0].trim(), url: e.seo_url, start: iso(e.start_date ?? e.end_date), end: iso(e.end_date),
        format: 'online', location: 'Online', audience: 'all', prize: cash ? (cur === 'USD' ? usd(cash) : `${cash.toLocaleString('en-US')} ${cur}`) : undefined, source: 'unstop',
      });
    }
    if (page >= (data?.last_page ?? 1)) break;
    await sleep(500);
  }
  return out;
}

async function zindi() {
  const { data = [] } = await get('https://api.zindi.africa/v1/competitions', 'json');
  return data
    .filter((c) => c.kind === 'competition' && c.open && !c.is_access_restricted && !c.secret_code_required && c.end_time)
    .map((c) => ({
      name: c.title.trim(), url: `https://zindi.africa/competitions/${c.id}`, start: iso(c.start_time), end: iso(c.end_time), deadline: c.entries_close_at ? iso(c.entries_close_at) : undefined,
      type: 'competition', format: 'online', location: 'Online', audience: 'all', prize: c.reward?.replace(/(\d) (\d{3})/g, '$1,$2').replace(/ (USD|EUR)$/, ''), tags: ['AI', 'data'], source: 'zindi',
    }));
}

async function drivendata() {
  const html = await get('https://www.drivendata.org/competitions/');
  const out = [];
  const day = (x) => (/(\d{4})(\d{2})(\d{2})$/.test(x ?? '') ? x.replace(/^.*?(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3') : '');
  for (const card of html.split(/(?=<div class="[^"]*\bprize-comp\b)/).slice(1)) {
    const attr = (k) => card.match(new RegExp(`data-${k}="([^"]*)"`))?.[1];
    const m = card.match(/<h3[^>]*>\s*<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
    if (attr('status_active') !== '1' || attr('reward_prize') !== '1' || !Number(attr('total_prize_purse')) || !m) continue;
    out.push({
      name: strip(m[2]), url: new URL(m[1], 'https://www.drivendata.org').href, start: day(attr('start_date')), end: day(attr('deadline')), type: 'competition',
      format: 'online', location: 'Online', audience: 'all', prize: usd(Number(attr('total_prize_purse')) || 0), tags: ['AI', 'data', 'social good'], source: 'drivendata',
    });
  }
  return out;
}

const SOURCES = { 'hackathon.kz': hackathonKz, 'artificial.kz': artificialKz, dorahacks, devpost, starfield, 'cerebral-valley': cerebralValley, mlh, hackclub, devfolio, ethglobal, hackerearth, unstop, zindi, drivendata };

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
    if (!h.name || !h.url || !h.end || h.end < soonest || h.start > latest || /\b(hacks? test|test hack|probe|drawing challenge|essay)\b/i.test(h.name)) continue;
    const twin = known.find((k) => sameEvent(k, h));
    if (twin) { if (VERBOSE) console.log(`  = ${h.name} (${h.source}) ~ ${twin.name}`); continue; }
    known.push(h);
    fresh.push(h);
    if (fresh.length >= MAX_NEW) break;
  }

  const block = fresh.map((h) => {
    const entry = { name: h.name, url: h.url, start: h.start, end: h.end, deadline: h.deadline, type: h.type ?? guessType(h.name, h.tags), format: h.format, location: h.location || undefined, audience: h.audience, prize: h.prize, tags: h.tags?.length ? h.tags : undefined, added: today, source: h.source };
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
