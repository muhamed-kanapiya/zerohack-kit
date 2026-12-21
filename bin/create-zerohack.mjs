#!/usr/bin/env node
// create-zerohack: start a hackathon project from a ZeroHack Kit starter in one command.
//
//   npx github:muhamed-kanapiya/zerohack-kit                 # asks what to create
//   npx github:muhamed-kanapiya/zerohack-kit my-app --template web-react
//
// Zero dependencies. Downloads only the starter you pick (uses the system `tar`,
// built into macOS, Linux and Windows 10+).

import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { Readable } from 'node:stream';
import readline from 'node:readline/promises';
import { stdin, stdout, argv, exit, platform } from 'node:process';

const REPO = 'muhamed-kanapiya/zerohack-kit';
const BRANCH = 'main';
const STARTERS = {
  'web-react': {
    title: 'Web app (React + Vite + Node API)',
    next: ['npm install', 'cp .env.example .env   # paste one free key, or skip and use demo mode', 'npm run dev'],
  },
  'telegram-bot': {
    title: 'Telegram bot (Node, zero dependencies)',
    next: ['cp .env.example .env   # add TELEGRAM_BOT_TOKEN from @BotFather and one AI key', 'node bot.js'],
  },
  'python-streamlit': {
    title: 'Python + Streamlit (data, ML, AI assistant)',
    next: ['python -m venv .venv && source .venv/bin/activate   # Windows: .venv\\Scripts\\activate', 'pip install -r requirements.txt', 'cp .env.example .env', 'streamlit run app.py'],
  },
  landing: {
    title: 'Landing page (one HTML file)',
    next: ['open index.html in a browser, edit window.CONFIG at the top'],
  },
};

const c = (n, s) => (stdout.isTTY ? `\x1b[${n}m${s}\x1b[0m` : s);
const lime = (s) => c('38;2;198;255;61', s);
const dim = (s) => c('2', s);
const bold = (s) => c('1', s);

function parseArgs() {
  const args = argv.slice(2);
  const out = { name: undefined, template: undefined, help: false };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '-h' || a === '--help') out.help = true;
    else if (a === '-t' || a === '--template') out.template = args[++i];
    else if (a.startsWith('--template=')) out.template = a.split('=')[1];
    else if (!a.startsWith('-')) out.name = a;
  }
  return out;
}

function help() {
  console.log(`
${lime('create-zerohack')} — start a hackathon project for $0

Usage:
  npx github:${REPO} [project-name] [--template <name>]

Templates:
${Object.entries(STARTERS).map(([k, v]) => `  ${k.padEnd(18)} ${v.title}`).join('\n')}
`);
}

async function download(starter, dest) {
  const url = `https://codeload.github.com/${REPO}/tar.gz/refs/heads/${BRANCH}`;
  const res = await fetch(url, { headers: { 'User-Agent': 'create-zerohack' } });
  if (!res.ok) throw new Error(`Download failed: ${res.status} ${url}`);
  fs.mkdirSync(dest, { recursive: true });
  const folder = `zerohack-kit-${BRANCH}/starters/${starter}`;
  await new Promise((resolve, reject) => {
    const tar = spawn('tar', ['-xzf', '-', '-C', dest, '--strip-components=3', folder], { stdio: ['pipe', 'inherit', 'inherit'] });
    tar.on('error', (e) => reject(new Error(`Could not run tar (${e.message}). Install tar or use: npx degit ${REPO}/starters/${starter} ${dest}`)));
    tar.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`tar exited with code ${code}`))));
    Readable.fromWeb(res.body).pipe(tar.stdin);
  });
  if (!fs.readdirSync(dest).length) throw new Error('Nothing was extracted. Check the template name.');
}

async function main() {
  const opts = parseArgs();
  if (opts.help) return help();

  console.log(`\n${lime('●')} ${bold('ZeroHack Kit')} ${dim('— join any hackathon with $0')}\n`);
  const rl = readline.createInterface({ input: stdin, output: stdout });
  try {
    let template = opts.template;
    if (!template || !STARTERS[template]) {
      if (template) console.log(`Unknown template "${template}".\n`);
      const keys = Object.keys(STARTERS);
      keys.forEach((k, i) => console.log(`  ${lime(i + 1)}  ${STARTERS[k].title} ${dim(`(${k})`)}`));
      const answer = (await rl.question(`\nWhat do you want to build? ${dim('[1]')} `)).trim() || '1';
      template = STARTERS[answer] ? answer : keys[Number(answer) - 1];
      if (!template) { console.log('Please pick 1–4.'); exit(1); }
    }

    let name = opts.name;
    if (!name) name = (await rl.question(`Project folder name ${dim(`[my-${template}]`)} `)).trim() || `my-${template}`;
    const dest = path.resolve(name);
    if (fs.existsSync(dest) && fs.readdirSync(dest).length) {
      console.log(`\nFolder "${name}" already exists and is not empty. Pick another name.`);
      exit(1);
    }

    console.log(`\nDownloading ${bold(template)} into ${bold(name)}…`);
    await download(template, dest);

    const pkg = path.join(dest, 'package.json');
    if (fs.existsSync(pkg)) {
      const json = JSON.parse(fs.readFileSync(pkg, 'utf8'));
      json.name = path.basename(dest).toLowerCase().replace(/[^a-z0-9-_.]/g, '-');
      fs.writeFileSync(pkg, `${JSON.stringify(json, null, 2)}\n`);
    }

    const copy = platform === 'win32' ? (s) => s.replace(/^cp /, 'copy ') : (s) => s;
    console.log(`\n${lime('✓')} Done. Next:\n`);
    console.log(`  cd ${name}`);
    for (const step of STARTERS[template].next) console.log(`  ${copy(step)}`);
    console.log(`\n${dim('No AI key yet? Run with AI_DEMO=1 and build the UI first.')}`);
    console.log(`${dim('Free AI keys in 5 minutes:')} https://github.com/${REPO}/tree/main/ai`);
    console.log(`${dim('Pitch kit:')} https://github.com/${REPO}/tree/main/pitch\n`);
  } finally {
    rl.close();
  }
}

main().catch((e) => { console.error(`\n✗ ${e.message}`); exit(1); });
