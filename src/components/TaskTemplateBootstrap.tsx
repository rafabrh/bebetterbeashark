"use client";

import { useEffect } from "react";
import type { ImportedTaskEntry } from "@/lib/taskImport";
import { useWeeklyStore } from "@/store/useWeeklyStore";

type Props = {
  entries: ImportedTaskEntry[];
};

export function TaskTemplateBootstrap({ entries }: Props) {
  const hasHydrated = useWeeklyStore((state) => state._hasHydrated);
  const syncTemplateTasks = useWeeklyStore((state) => state.syncTemplateTasks);

  useEffect(() => {
    if (!hasHydrated || entries.length === 0) return;
    syncTemplateTasks(entries);
  }, [entries, hasHydrated, syncTemplateTasks]);

  return null;
}
