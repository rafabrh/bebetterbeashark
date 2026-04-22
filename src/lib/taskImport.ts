import { DAY_META, DAY_ORDER } from "@/lib/days";
import type { DayId } from "@/types";

export type ImportedTaskEntry = {
  day: DayId;
  text: string;
};

export type ParsedTaskImport = {
  entries: ImportedTaskEntry[];
  byDay: Record<DayId, string[]>;
  ignoredLines: string[];
};

const DAY_ALIASES: Record<string, DayId> = {
  segunda: "monday",
  "segunda-feira": "monday",
  seg: "monday",
  terca: "tuesday",
  "terca-feira": "tuesday",
  ter: "tuesday",
  quarta: "wednesday",
  "quarta-feira": "wednesday",
  qua: "wednesday",
  quinta: "thursday",
  "quinta-feira": "thursday",
  qui: "thursday",
  sexta: "friday",
  "sexta-feira": "friday",
  sex: "friday",
  sabado: "saturday",
  sab: "saturday",
  domingo: "sunday",
  dom: "sunday",
};

function emptyImportMap(): Record<DayId, string[]> {
  return DAY_ORDER.reduce(
    (acc, day) => {
      acc[day] = [];
      return acc;
    },
    {} as Record<DayId, string[]>
  );
}

function normalizeDayLabel(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/:+$/, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function resolveDayId(line: string): DayId | null {
  return DAY_ALIASES[normalizeDayLabel(line)] ?? null;
}

export function parseTaskImport(raw: string): ParsedTaskImport {
  const byDay = emptyImportMap();
  const ignoredLines: string[] = [];
  let currentDay: DayId | null = null;

  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    const dayId = resolveDayId(trimmed);
    if (dayId) {
      currentDay = dayId;
      continue;
    }

    const taskMatch = trimmed.match(/^[-*•]\s+(.+)$/);
    if (taskMatch && currentDay) {
      const text = taskMatch[1].trim();
      if (text) byDay[currentDay].push(text);
      continue;
    }

    ignoredLines.push(trimmed);
  }

  return {
    byDay,
    ignoredLines,
    entries: DAY_ORDER.flatMap((day) =>
      byDay[day].map((text) => ({ day, text }))
    ),
  };
}

export function describeImportedDay(day: DayId) {
  return DAY_META[day].full;
}
