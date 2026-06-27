import { useEffect, useState } from "react";
import type { Activity } from "../types/Activity";

const STORAGE_KEY = "activity-timer-activities";

export function useActivities() {
  const [activities, setActivities] = useState<Activity[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        console.error("Failed to read saved activities.");
      }
    }

    return [
      {
        id: 1,
        name: "Dissertation",
        goalMinutes: 600,
        period: "weekly",
        color: "#22c55e",
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(activities)
    );
  }, [activities]);

  function addActivity(activity: Activity) {
    setActivities((previous) => [...previous, activity]);
  }

  function deleteActivity(id: number) {
    setActivities((previous) =>
      previous.filter((activity) => activity.id !== id)
    );
  }

  function updateActivity(updated: Activity) {
    setActivities((previous) =>
      previous.map((activity) =>
        activity.id === updated.id ? updated : activity
      )
    );
  }

  return {
    activities,
    addActivity,
    deleteActivity,
    updateActivity,
  };
}