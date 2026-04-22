export type DayId =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export type Task = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
  completedAt?: number;
};

export type Day = {
  id: DayId;
  tasks: Task[];
};

export type WeekState = {
  days: Record<DayId, Day>;
};
