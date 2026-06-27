export type Activity = {
  id: number;
  name: string;
  goalMinutes: number;
  period: "daily" | "weekly";
  color: string;
};