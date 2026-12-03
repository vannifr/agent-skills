import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scanLines, table } from './skill-usage.mjs';

const call = (name, input) => JSON.stringify({ message: { content: [{ type: 'tool_use', name, input }] } });

test('counts Skill tool calls, also with plugin prefix', () => {
  const usage = {};
  scanLines([call('Skill', { skill: 'agent-skills:ci-hardening' })], ['ci-hardening'], 'p', 's', usage);
  assert.equal(usage['ci-hardening'].calls, 1);
});

test('counts reads of a skill directory', () => {
  const usage = {};
  scanLines([call('Read', { file_path: '/x/skills/site-revision/SKILL.md' })], ['site-revision'], 'p', 's', usage);
  assert.equal(usage['site-revision'].sessions.size, 1);
});

test('ignores bad json, other tools and unknown skills', () => {
  const usage = {};
  scanLines(['{oops "tool_use"', call('Skill', { skill: 'other' }), call('Bash', { command: 'ls' })], ['a'], 'p', 's', usage);
  assert.deepEqual(usage, {});
});

test('table lists unused skills with zero', () => {
  assert.match(table(['a'], {}), /^a\tcalls=0\tsessions=0\tprojects=-$/);
});
