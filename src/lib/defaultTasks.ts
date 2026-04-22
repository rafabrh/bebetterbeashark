import "server-only";

import { readFile } from "node:fs/promises";
import path from "node:path";
import { parseTaskImport, type ImportedTaskEntry } from "@/lib/taskImport";

const DEFAULT_TASKS_FILE = path.join(process.cwd(), "rotina-semanal.md");

export async function loadDefaultTaskEntries(): Promise<ImportedTaskEntry[]> {
  try {
    const raw = await readFile(DEFAULT_TASKS_FILE, "utf-8");
    return parseTaskImport(raw).entries;
  } catch (error) {
    console.warn("Nao foi possivel carregar rotina-semanal.md:", error);
    return [];
  }
}
