/**
 * Proof that a `__caller` came from the hook (C01). The hook writes a single-use
 * receipt outside the project and the server consumes it; a `__caller` typed by
 * the model has none.
 */
import { randomBytes } from 'node:crypto';
import { mkdir, readFile, readdir, rm, stat, unlink, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';

/** Longer than any permission prompt is left open. */
const TTL_MS = 60 * 60_000;

/** Injected by the PreToolUse hook; whatever the model sent is overwritten. */
export interface Caller {
  session: string;
  agent: string | null;
  receipt?: string;
}

interface Receipt {
  tool: string;
  toolUseId: string | null;
  session: string;
  agent: string | null;
}

/**
 * Both processes must compute the same folder. CLAUDE_PLUGIN_DATA is not used:
 * Claude Code can give the hook and the MCP server different values.
 */
const dir = (): string => path.join(homedir(), '.claude', 'ai-office', 'receipts');

export async function issueReceipt(input: Receipt): Promise<string> {
  const folder = dir();
  await mkdir(folder, { recursive: true });
  // A call the user denies never reaches the server; drop what it left behind.
  for (const name of await readdir(folder)) {
    const file = path.join(folder, name);
    const info = await stat(file).catch(() => undefined);
    if (info && Date.now() - info.mtimeMs > TTL_MS) await rm(file, { force: true });
  }
  const id = randomBytes(16).toString('hex');
  await writeFile(path.join(folder, id), JSON.stringify(input));
  return id;
}

/** True exactly once, and only for the tool and caller the hook saw. */
export async function consumeReceipt(tool: string, caller: Caller): Promise<boolean> {
  if (!/^[0-9a-f]{32}$/.test(caller.receipt ?? '')) return false;
  const file = path.join(dir(), caller.receipt!);
  try {
    const saved = JSON.parse(await readFile(file, 'utf8')) as Receipt;
    // Of two concurrent consumers only one can remove the file.
    await unlink(file);
    return saved.tool === tool && saved.session === caller.session && saved.agent === caller.agent;
  } catch {
    return false;
  }
}
