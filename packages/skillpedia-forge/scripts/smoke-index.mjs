// Smoke src/index.js with the real @forge/api installed: module
// loads, all six handlers exist, and the no-I/O guard paths behave
// (invalid slug / issue key / empty task, MCP confirmations cannot
// reach a package because the slug guard runs first and core tests
// cover the gate). Network paths need a real Forge runtime: UNKNOWN.
import assert from 'node:assert/strict';
import * as handlers from '../src/index.js';

for (const name of [
  'searchSkills', 'getSkillPackage', 'searchSkillsForIssue',
  'searchSkillsRovo', 'getSkillPackageRovo',
  'searchSkillsForIssueRovo',
]) {
  assert.equal(typeof handlers[name], 'function', `${name} exported`);
}

assert.match(
  (await handlers.getSkillPackage({ slug: '../escape', confirmations: 3 }))
    .error,
  /unsafe skill slug/);
assert.match(
  (await handlers.getSkillPackageRovo({ slug: 'a/b' })).error,
  /unsafe skill slug/);
assert.match(
  (await handlers.searchSkillsForIssue({ issueKey: 'nope' })).error,
  /invalid Jira issue key/);
assert.match(
  (await handlers.searchSkillsForIssueRovo({})).error,
  /invalid Jira issue key/);
await assert.rejects(
  () => handlers.searchSkills({ task: '  ', confirmations: 3 }),
  /non-empty string/);
await assert.rejects(
  () => handlers.searchSkillsRovo({ task: '' }),
  /non-empty string/);

console.log('smoke-index: PASS (6 handlers, guard paths, no I/O)');
console.log(
  'smoke-index: UNKNOWN live index fetch / Jira read / Rovo / MCP ' +
  '(needs forge deploy on a real site)');
