import type { DayId } from "@/types";

export const DAY_ORDER: DayId[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

export const DAY_META: Record<
  DayId,
  { full: string; short: string; index: number; letter: string }
> = {
  monday: { full: "Segunda", short: "SEG", index: 1, letter: "S" },
  tuesday: { full: "Ter\u00e7a", short: "TER", index: 2, letter: "T" },
  wednesday: { full: "Quarta", short: "QUA", index: 3, letter: "Q" },
  thursday: { full: "Quinta", short: "QUI", index: 4, letter: "Q" },
  friday: { full: "Sexta", short: "SEX", index: 5, letter: "S" },
  saturday: { full: "S\u00e1bado", short: "S\u00c1B", index: 6, letter: "S" },
  sunday: { full: "Domingo", short: "DOM", index: 0, letter: "D" },
};

export function getTodayId(now: Date = new Date()): DayId {
  const day = now.getDay();
  const found = DAY_ORDER.find((id) => DAY_META[id].index === day);
  return found ?? "monday";
}
