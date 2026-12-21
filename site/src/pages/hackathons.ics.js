// Calendar feed: subscribe once, new hackathons appear in your calendar automatically.
import { createHash } from 'node:crypto';
import { getHackathons, REPO } from '../lib/data.js';

const esc = (s = '') => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const day = (d) => d.replace(/-/g, '');
const nextDay = (d) => new Date(Date.parse(`${d}T00:00:00Z`) + 864e5).toISOString().slice(0, 10).replace(/-/g, '');
// Fold long lines to 75 octets as RFC 5545 asks.
const fold = (line) => {
  const out = [];
  let cur = '';
  for (const ch of line) {
    if (Buffer.byteLength(cur + ch) > 74) { out.push(cur); cur = ` ${ch}`; } else cur += ch;
  }
  out.push(cur);
  return out.join('\r\n');
};

export function GET() {
  const cutoff = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
  const stamp = `${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`;
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ZeroHack Kit//Hackathons//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'X-WR-CALNAME:ZeroHack Kit · Hackathons', 'X-WR-CALDESC:Upcoming hackathons from ZeroHack Kit', 'REFRESH-INTERVAL;VALUE=DURATION:PT12H', 'X-PUBLISHED-TTL:PT12H',
  ];
  for (const h of getHackathons().filter((x) => x.end >= cutoff)) {
    const start = h.start || h.end;
    const desc = [h.prize && `Prize: ${h.prize}`, h.audience && h.audience !== 'all' && `For: ${h.audience}`, h.tags?.length && `Tags: ${h.tags.join(', ')}`, h.url, `Calendar by ZeroHack Kit: ${REPO}`].filter(Boolean).join('\n');
    lines.push(
      'BEGIN:VEVENT',
      `UID:${createHash('sha1').update(h.url).digest('hex')}@zerohack-kit`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${day(start)}`,
      `DTEND;VALUE=DATE:${nextDay(h.end)}`,
      `SUMMARY:${esc(h.name)}`,
      `LOCATION:${esc(h.location ?? '')}`,
      `URL:${h.url}`,
      `DESCRIPTION:${esc(desc)}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');
  return new Response(lines.map(fold).join('\r\n') + '\r\n', { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
}
