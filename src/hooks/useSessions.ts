import { useEffect, useState } from "react";
import type { Session } from "../types/Session";

const STORAGE_KEY = "activity-timer-sessions";

export function useSessions() {
  const [sessions, setSessions] = useState<Session[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        console.error("Failed to load sessions.");
      }
    }

    return [];
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(sessions)
    );
  }, [sessions]);

  function addSession(session: Session) {
    setSessions((previous) => [...previous, session]);
  }

  function getCompletedSeconds(
    activityId: number,
    period: "daily" | "weekly"
  ) {
    const now = new Date();

    const filtered = sessions.filter((session) => {
      if (session.activityId !== activityId) {
        return false;
      }

      const date = new Date(session.timestamp);

      if (period === "daily") {
        return (
          date.getFullYear() === now.getFullYear() &&
          date.getMonth() === now.getMonth() &&
          date.getDate() === now.getDate()
        );
      }

      const startOfWeek = new Date(now);
      startOfWeek.setHours(0, 0, 0, 0);
      startOfWeek.setDate(
        now.getDate() - now.getDay()
      );

      return date >= startOfWeek;
    });

    return filtered.reduce(
      (total, session) => total + session.durationSeconds,
      0
    );
  }

  function resetDailySessions(
    dailyActivityIds: number[]
  ) {
    const now = new Date();

    setSessions((previous) =>
      previous.filter((session) => {
        if (
          !dailyActivityIds.includes(session.activityId)
        ) {
          return true;
        }

        const date = new Date(session.timestamp);

        const isToday =
          date.getFullYear() === now.getFullYear() &&
          date.getMonth() === now.getMonth() &&
          date.getDate() === now.getDate();

        return !isToday;
      })
    );
  }

  function resetWeeklySessions(
    weeklyActivityIds: number[]
  ) {
    const now = new Date();

    const startOfWeek = new Date(now);
    startOfWeek.setHours(0, 0, 0, 0);
    startOfWeek.setDate(
      now.getDate() - now.getDay()
    );

    setSessions((previous) =>
      previous.filter((session) => {
        if (
          !weeklyActivityIds.includes(session.activityId)
        ) {
          return true;
        }

        const date = new Date(session.timestamp);

        return date < startOfWeek;
      })
    );
  }

  return {
    sessions,
    addSession,
    getCompletedSeconds,
    resetDailySessions,
    resetWeeklySessions,
  };
}