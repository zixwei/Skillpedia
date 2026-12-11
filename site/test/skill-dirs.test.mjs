import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isCandidateSkillDir, NON_SKILL_DIRS, EXCLUDED_TEMPLATE_DIRS } from '../src/lib/skill-dirs.mjs';

test('templates, site code and hidden dirs are never skills', () => {
  for (const d of ['_template', '_selftest', 'student-skill', 'site', 'node_modules', '.github', '.git', '']) {
    assert.equal(isCandidateSkillDir(d), false, d);
  }
  assert.deepEqual(EXCLUDED_TEMPLATE_DIRS, ['_template', '_selftest', 'student-skill']);
  for (const d of EXCLUDED_TEMPLATE_DIRS) assert.ok(NON_SKILL_DIRS.has(d));
});

test('ordinary skill directory names are candidates', () => {
  for (const d of ['007', 'mcp', 'grim:council', 'DSD변환', 'FreeToken-Bots', '_lib', 'docs']) {
    assert.equal(isCandidateSkillDir(d), true, d);
  }
});
