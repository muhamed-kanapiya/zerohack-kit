import { guessType } from './hack-type.js';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { load as loadYaml } from 'js-yaml';

// The site lives in /site, data lives in /library at the repo root.
const LIBRARY = path.resolve(process.cwd(), '..', 'library');

function readYaml(file) {
  const full = path.join(LIBRARY, file);
  if (!fs.existsSync(full)) return [];
  return loadYaml(fs.readFileSync(full, 'utf8')) ?? [];
}

export function getStories() {
  const dir = path.join(LIBRARY, 'stories');
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => {
      const { data } = matter(fs.readFileSync(path.join(dir, f), 'utf8'));
      return { slug: f.replace(/\.md$/, ''), ...data };
    })
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
}

export const getResources = () => readYaml('resources.yml');
export const getCommunities = () => readYaml('communities.yml');
export const getDonate = () => ({ goals: [], methods: [], spent: [], ...readYaml('donate.yml') });
export const getPerks = () => readYaml('perks.yml').filter((x) => x && x.name && x.url);
export const getArticles = () =>
  readYaml('articles.yml')
    .filter((x) => x && x.title && x.url)
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0));

export const REPO = 'https://github.com/muhamed-kanapiya/zerohack-kit';
export const CONTACT = { telegram: 'https://t.me/muhamed_kanapiya', email: 'muhamedkanapiya@gmail.com' };

const iso = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : d ? String(d) : '');
// Next relevant date: the start for upcoming events, the end for running ones.
const today = new Date().toISOString().slice(0, 10);
const sortKey = (h) => (h.start && h.start >= today ? h.start : h.end);
export function getHackathons() {
  return readYaml('hackathons.yml')
    .filter((h) => h && h.name && h.url && h.end)
    .map((h) => ({ ...h, start: iso(h.start), end: iso(h.end), deadline: iso(h.deadline), tags: h.tags ?? [], type: h.type ?? guessType(h.name, h.tags ?? []), kz: /kazakhstan|казахстан|qazaq/i.test(`${h.location ?? ''} ${h.name} ${(h.tags ?? []).join(' ')}`) }))
    .sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
}
