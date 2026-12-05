// Action reference generator. Runs under vitest (mcp does the same for the MCP
// catalog) so `@snowluma/onebot/action-docs` resolves through the proton plugin
// exactly as onebot's own tests do, and writes the checked-in Markdown that
// README links as the OneBot action reference.
//
// The file is a build-time snapshot of the live `ActionSpec.describe()` metadata,
// so it can never describe an action set that the runtime does not implement.
import { mkdirSync, writeFileSync } from 'node:fs';
import { it, expect } from 'vitest';
import { collectActionDocs, renderActionDocsMarkdown } from '@snowluma/onebot/action-docs';

it('writes docs/onebot-actions.md from the live action specs', () => {
  const docs = collectActionDocs();

  expect(docs.length).toBeGreaterThan(100);
  for (const doc of docs) {
    expect(doc.name).toBeTruthy();
  }

  const target = new URL('../../../docs/onebot-actions.md', import.meta.url);
  mkdirSync(new URL('../../../docs/', import.meta.url), { recursive: true });
  writeFileSync(target, renderActionDocsMarkdown(docs));
});
