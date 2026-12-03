#!/usr/bin/env node
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import { homedir } from 'node:os';

export function skillNames(dir) {
  return readdirSync(dir).filter((n) => existsSync(join(dir, n, 'SKILL.md'))).sort();
}

export function scanLines(lines, names, project, session, usage) {
  for (const line of lines) {
    if (!line.includes('"tool_use"')) continue;
    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      continue;
    }
    const content = entry?.message?.content;
    if (!Array.isArray(content)) continue;
    for (const c of content) {
      if (c?.type !== 'tool_use') continue;
      const hits = new Set();
      if (c.name === 'Skill') {
        const s = String(c.input?.skill ?? '').split(':').pop();
        if (names.includes(s)) hits.add(s);
      }
      const text = JSON.stringify(c.input ?? {});
      for (const n of names) if (text.includes(`skills/${n}/`)) hits.add(n);
      for (const n of hits) {
        const u = (usage[n] ??= { calls: 0, sessions: new Set(), projects: new Set() });
        u.calls += 1;
        u.sessions.add(session);
        u.projects.add(project);
      }
    }
  }
}

export function scanAll(root, names, exclude = []) {
  const usage = {};
  for (const proj of readdirSync(root)) {
    if (exclude.some((x) => proj.includes(x))) continue;
    const pdir = join(root, proj);
    if (!statSync(pdir).isDirectory()) continue;
    for (const f of readdirSync(pdir)) {
      if (!f.endsWith('.jsonl')) continue;
      const lines = readFileSync(join(pdir, f), 'utf8').split('\n');
      scanLines(lines, names, proj, basename(f, '.jsonl'), usage);
    }
  }
  return usage;
}

export function table(names, usage) {
  return names
    .map((n) => {
      const u = usage[n];
      return `${n}\tcalls=${u?.calls ?? 0}\tsessions=${u?.sessions.size ?? 0}\tprojects=${u ? [...u.projects].join(',') : '-'}`;
    })
    .join('\n');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const skillsDir = new URL('../skills', import.meta.url).pathname;
  const root = process.argv[2] ?? join(homedir(), '.claude', 'projects');
  const names = skillNames(skillsDir);
  const usage = scanAll(root, names, ['projects-agent-skills', 'kairos']);
  console.log(table(names, usage));
}
