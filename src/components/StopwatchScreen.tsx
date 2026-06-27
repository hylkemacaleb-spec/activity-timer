import type { Activity } from "../types/Activity";
import type { Session } from "../types/Session";

type Props = {
  activity: Activity;
  elapsedSeconds: number;
  running: boolean;
  start: () => void;
  pause: () => void;
  reset: () => void;
  onBack: () => void;
  onSaveSession: (session: Session) => void;
};

function StopwatchScreen({
  activity,
  elapsedSeconds,
  running,
  start,
  pause,
  reset,
  onBack,
  onSaveSession,
}: Props) {
  const hours = Math.floor(elapsedSeconds / 3600);

  const minutes = Math.floor(
    (elapsedSeconds % 3600) / 60
  );

  const seconds = elapsedSeconds % 60;

  function handleStop() {
    if (elapsedSeconds === 0) return;

    onSaveSession({
      id: Date.now(),
      activityId: activity.id,
      durationSeconds: elapsedSeconds,
      timestamp: new Date().toISOString(),
    });

    reset();

    onBack();
  }

  return (
    <main className="app">

      <button
        className="back-button"
        onClick={onBack}
      >
        ← Back
      </button>

      <h1 className="title">
        {activity.name}
      </h1>

      <div className="stopwatch">
        {String(hours).padStart(2, "0")}:
        {String(minutes).padStart(2, "0")}:
        {String(seconds).padStart(2, "0")}
      </div>

      {!running ? (
        <button
          className="add-button"
          onClick={start}
        >
          {elapsedSeconds === 0
            ? "Start"
            : "Resume"}
        </button>
      ) : (
        <button
          className="pause-button"
          onClick={pause}
        >
          Pause
        </button>
      )}

      {elapsedSeconds > 0 && (
        <button
          className="stop-button"
          onClick={handleStop}
        >
          Finish Session
        </button>
      )}

    </main>
  );
}

export default StopwatchScreen;