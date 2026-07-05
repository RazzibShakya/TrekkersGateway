import { promises as fs } from "fs";
import path from "path";

/**
 * Minimal JSON-array file store used for record-keeping (bookings, contact
 * messages) until a real database is wired up. Writes to a given file are
 * serialized through an in-process queue so two concurrent requests can't
 * interleave reads/writes and corrupt or drop data — this is fine for a
 * low-traffic app on a single Node process, but is not a substitute for a
 * real database with proper transactions if traffic grows.
 */

const DATA_DIR = path.join(process.cwd(), "data");

// One queued promise per file path; each write chains onto the previous
// one so read-modify-write cycles never overlap for the same file.
const writeQueues = new Map<string, Promise<void>>();

function resolvePath(fileName: string): string {
  return path.join(DATA_DIR, fileName);
}

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

function isErrnoException(err: unknown): err is NodeJS.ErrnoException {
  return err instanceof Error && "code" in err;
}

/** Reads a JSON array file, returning `[]` if it doesn't exist yet or is empty/corrupt. */
export async function readJsonArray<T>(fileName: string): Promise<T[]> {
  await ensureDataDir();
  const target = resolvePath(fileName);
  try {
    const raw = await fs.readFile(target, "utf-8");
    if (!raw.trim()) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch (err) {
    if (isErrnoException(err) && err.code === "ENOENT") {
      await fs.writeFile(target, "[]", "utf-8");
      return [];
    }
    // Corrupt JSON or unreadable file — don't silently pretend it's empty
    // and risk overwriting whatever's actually on disk; surface the error.
    throw err;
  }
}

/**
 * Serialized read-modify-write against a JSON array file. `mutator` receives
 * the current records and returns the records to persist plus a result to
 * hand back to the caller. Guaranteed not to interleave with other calls
 * against the same file name.
 */
export async function updateJsonArray<T, R>(
  fileName: string,
  mutator: (records: T[]) => { records: T[]; result: R }
): Promise<R> {
  const target = resolvePath(fileName);
  const previous = writeQueues.get(target) ?? Promise.resolve();

  const run: Promise<R> = previous.then(async () => {
    const records = await readJsonArray<T>(fileName);
    const { records: nextRecords, result } = mutator(records);
    await ensureDataDir();
    await fs.writeFile(target, JSON.stringify(nextRecords, null, 2), "utf-8");
    return result;
  });

  // Keep the queue alive even if this write fails, so a single bad write
  // doesn't permanently wedge every future write to this file.
  writeQueues.set(
    target,
    run.then(
      () => undefined,
      () => undefined
    )
  );

  return run;
}
