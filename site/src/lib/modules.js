import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { REPO } from './data.js';
import { prefix } from './i18n.js';

const ROOT = path.resolve(process.cwd(), '..');
export const MODULES = ['starters', 'ai', 'pitch', 'design', 'playbook', 'library'];
export const LIVE = ['starters', 'ai', 'pitch', 'design', 'playbook', 'library'];
export const MODULE_ICONS = { starters: 'Rocket', ai: 'Sparkles', pitch: 'Presentation', design: 'Palette', playbook: 'CalendarClock', library: 'Library' };

const pageUrl = (base, lang, dir) => `${base}${prefix(lang)}m/${dir}/`;

function rewriteLinks(html, { dir, lang, base }) {
  html = html.replace(/src="([^"]+)"/g, (all, src) => {
    if (/^(https?:|data:)/.test(src)) return all;
    const resolved = path.posix.normalize(path.posix.join(dir, src));
    return `src="${REPO.replace('github.com', 'raw.githubusercontent.com')}/main/${resolved}" loading="lazy"`;
  });
  return html.replace(/href="([^"]+)"/g, (all, href) => {
    if (/^(https?:|mailto:|#)/.test(href)) return all;
    // language switch inside a module README
    if (href === 'README.ru.md') return `href="${pageUrl(base, 'ru', dir)}"`;
    if (href === 'README.kk.md') return `href="${pageUrl(base, 'kk', dir)}"`;
    if (href === 'README.md') return `href="${pageUrl(base, 'en', dir)}"`;
    const [p, hash = ''] = href.split('#');
    const resolved = path.posix.normalize(path.posix.join(dir, p));
    const clean = resolved.replace(/\/(README(\.(ru|kk))?\.md)?$/, '');
    if (MODULES.includes(clean)) return `href="${pageUrl(base, lang, clean)}${hash ? '#' + hash : ''}"`;
    if (resolved.startsWith('..')) return `href="${REPO}"`;
    const kind = p.endsWith('/') ? 'tree' : 'blob';
    return `href="${REPO}/${kind}/main/${resolved.replace(/\/$/, '')}${hash ? '#' + hash : ''}"`;
  });
}

export function getModule(dir, lang) {
  const ru = path.join(ROOT, dir, 'README.ru.md');
  const kk = path.join(ROOT, dir, 'README.kk.md');
  const en = path.join(ROOT, dir, 'README.md');
  // Kazakh falls back to Russian until a README.kk.md exists.
  const file = lang === 'kk' && fs.existsSync(kk) ? kk : (lang === 'ru' || lang === 'kk') && fs.existsSync(ru) ? ru : en;
  let md = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : `# ${dir}/\n\nComing soon.`;
  // drop the "[Русский](README.ru.md)" / "[English](README.md)" line: the site has its own switch
  md = md.replace(/^\[(Русский|English|Қазақша)\]\(README(\.(ru|kk))?\.md\).*$/m, '');
  const titleMatch = md.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : dir;
  md = md.replace(/^#\s+.+$/m, ''); // h1 is rendered by the page
  const base = import.meta.env.BASE_URL;
  const html = rewriteLinks(marked.parse(md, { gfm: true }), { dir, lang, base });
  const source = path.relative(ROOT, file).split(path.sep).join('/');
  return { title, html, source, translated: lang !== 'kk' || file === kk, editUrl: `${REPO}/edit/main/${source}`, folderUrl: `${REPO}/tree/main/${dir}` };
}

export { pageUrl };
