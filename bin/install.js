#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');

const SKILLS = ['tool-librarian'];
const PKG = path.join(__dirname, '..');
// Our SKILL.md names this library path. It tells our copy apart from someone else's skill
// that happens to have the same name.
const OURS = 'tool-librarian/library.md';

const args = process.argv.slice(2);
const isProject = args.includes('--project') || args.includes('-p');
const force = args.includes('--force');

console.log(`\ntool-librarian installer\n`);

// Claude Code loads a skill only as a folder with a SKILL.md inside, so this copies the
// folder. A zipped .skill file in the skills folder is ignored. Nothing at the target is deleted.
function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

// Claude Code reads ~/.claude/skills/. Other agents read ~/.agents/skills/.
const base = isProject ? process.cwd() : os.homedir();
const targets = [
  path.join(base, '.agents', 'skills'),
  path.join(base, '.claude', 'skills'),
];

let anySuccess = false;

for (const name of SKILLS) {
  const src = path.join(PKG, 'skills', name);
  if (!fs.existsSync(path.join(src, 'SKILL.md'))) {
    console.error(`Skill folder ${name} not found in package. Try reinstalling.`);
    process.exit(1);
  }
  for (const targetDir of targets) {
    const dest = path.join(targetDir, name);
    const existing = path.join(dest, 'SKILL.md');
    try {
      if (!force && fs.existsSync(existing) && !fs.readFileSync(existing, 'utf8').includes(OURS)) {
        console.warn(`skipped: ${dest} holds a different skill called "${name}". Left it alone.`);
        console.warn(`         Run again with --force to replace it.`);
        continue;
      }
      copyDir(src, dest);
      console.log(`installed: ${dest}`);
      anySuccess = true;
    } catch (err) {
      console.warn(`could not install to ${targetDir}: ${err.message}`);
    }
  }
}

if (!anySuccess) {
  console.error('Installation failed. Check folder permissions.');
  process.exit(1);
}

if (isProject) {
  console.log(`\nTip: commit .agents/skills/ and .claude/skills/ to share with your team.`);
}

console.log(`\nHow to use:`);
console.log(`   Drop a link and say "add this to my toolbox"`);
console.log(`   Or ask "what is the best tool for X" and it answers from your own library`);
console.log(`   The library lives at ~/.claude/tool-librarian/library.md and is yours to edit`);

console.log(`\nAlso installable as a Claude Code plugin:`);
console.log(`  /plugin marketplace add jainulabudeenm/tool-librarian`);
console.log(`  /plugin install tool-librarian`);

console.log(`\nTo update later: npx tool-librarian@latest\n`);
