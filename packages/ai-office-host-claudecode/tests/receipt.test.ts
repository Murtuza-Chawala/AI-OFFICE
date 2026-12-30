import { afterEach, describe, expect, it, vi } from 'vitest';
import { consumeReceipt, issueReceipt } from '../src/office/receipt.js';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('receipts', () => {
  // Claude Code 2.1.358 gave the hook and the MCP server different CLAUDE_PLUGIN_DATA folders.
  it('are found by a server whose CLAUDE_PLUGIN_DATA differs from the hook', async () => {
    const seen = { tool: 'oficina_status', session: 's1', agent: null };
    vi.stubEnv('CLAUDE_PLUGIN_DATA', 'hook-data');
    const receipt = await issueReceipt({ ...seen, toolUseId: null });
    vi.stubEnv('CLAUDE_PLUGIN_DATA', 'server-data');

    expect(await consumeReceipt(seen.tool, { session: 's1', agent: null, receipt })).toBe(true);
    expect(await consumeReceipt(seen.tool, { session: 's1', agent: null, receipt })).toBe(false);
  });
});
