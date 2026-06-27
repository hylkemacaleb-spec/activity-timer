import { useState } from "react";
import "./App.css";

import ActivityCard from "./components/ActivityCard";
import AddActivityModal from "./components/AddActivityModal";
import InspirationPanel from "./components/InspirationPanel";
import StopwatchScreen from "./components/StopwatchScreen";

import { useActivities } from "./hooks/useActivities";
import { useSessions } from "./hooks/useSessions";
import { useStopwatch } from "./hooks/useStopwatch";

import type { Activity } from "./types/Activity";
import type { Session } from "./types/Session";

function App() {
  const {
    activities,
    addActivity,
    updateActivity,
    deleteActivity,
  } = useActivities();
const {
    addSession,
    getCompletedSeconds,
    resetDailySessions,
    resetWeeklySessions,
  } = useSessions();

  const stopwatch = useStopwatch();

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Activity>();
  const [deleting, setDeleting] = useState<Activity>();
  const [selectedActivity, setSelectedActivity] =
    useState<Activity>();

  if (selectedActivity) {
    return (
      <StopwatchScreen
        activity={selectedActivity}
        elapsedSeconds={stopwatch.elapsedSeconds}
        running={stopwatch.running}
        start={stopwatch.start}
        pause={stopwatch.pause}
        reset={stopwatch.reset}
        onBack={() => setSelectedActivity(undefined)}
        onSaveSession={(session: Session) => {
          addSession(session);
        }}
      />
    );
  }

  return (
    <main className="app">
      <h1 className="title">
        Activity Timer
      </h1>

      <InspirationPanel />

      <div className="toolbar">
        <button
          className="toolbar-button"
          onClick={() => {
            setEditing(undefined);
            setShowForm(true);
          }}
        >
          + Add
        </button>

        <button
          className="toolbar-button"
          onClick={() => {
            const dailyIds = activities
              .filter(
                (activity) =>
                  activity.period === "daily"
              )
              .map((activity) => activity.id);

            resetDailySessions(dailyIds);
          }}
        >
          ↻ Daily
        </button>

        <button
          className="toolbar-button"
          onClick={() => {
            const weeklyIds = activities
              .filter(
                (activity) =>
                  activity.period === "weekly"
              )
              .map((activity) => activity.id);

            resetWeeklySessions(weeklyIds);
          }}
        >
          ↻ Weekly
        </button>
      </div>

      {activities.map((activity) => {
        const completedMinutes = Math.floor(
          getCompletedSeconds(
            activity.id,
            activity.period
          ) / 60
        );

        const remainingMinutes =
          activity.goalMinutes -
          completedMinutes;

        return (
          <div
            key={activity.id}
            onClick={() =>
              setSelectedActivity(activity)
            }
            style={{ cursor: "pointer" }}
          >
            <ActivityCard
              activity={activity}
              remainingMinutes={remainingMinutes}
              onEdit={(activity) => {
                setEditing(activity);
                setShowForm(true);
              }}
              onDelete={(activity) =>
                setDeleting(activity)
              }
            />
          </div>
        );
      })}

      {showForm && (
        <AddActivityModal
          activity={editing}
          onCancel={() => {
            setEditing(undefined);
            setShowForm(false);
          }}
          onSave={(activity) => {
            if (editing) {
              updateActivity(activity);
            } else {
              addActivity(activity);
            }

            setEditing(undefined);
            setShowForm(false);
          }}
        />
      )}

      {deleting && (
        <div className="modal-backdrop">
          <div className="modal">
            <h2>Delete Activity?</h2>

            <p>
              Are you sure you want to delete
              <strong> {deleting.name}</strong>?
            </p>

            <div className="button-row">
              <button
                onClick={() =>
                  setDeleting(undefined)
                }
              >
                Cancel
              </button>

              <button
                className="danger-button"
                onClick={() => {
                  deleteActivity(deleting.id);
                  setDeleting(undefined);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;