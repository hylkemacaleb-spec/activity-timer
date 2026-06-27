import { useState } from "react";
import type { Activity } from "../types/Activity";

type Props = {
  activity: Activity;
  remainingMinutes: number;
  onEdit: (activity: Activity) => void;
  onDelete: (activity: Activity) => void;
};

function ActivityCard({
  activity,
  remainingMinutes,
  onEdit,
  onDelete,
}: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  const goalHours = Math.floor(activity.goalMinutes / 60);
  const goalMinutes = activity.goalMinutes % 60;

  const remainingHours = Math.floor(
    Math.max(remainingMinutes, 0) / 60
  );

  const remainingMins =
    Math.max(remainingMinutes, 0) % 60;

  const completedMinutes = Math.max(
    0,
    activity.goalMinutes - remainingMinutes
  );

  const progress = Math.min(
    100,
    (completedMinutes / activity.goalMinutes) * 100
  );

  return (
    <div className="activity-card">
      <button
        className="menu-button"
        onClick={(e) => {
          e.stopPropagation();
          setMenuOpen(!menuOpen);
        }}
      >
        ⋮
      </button>

      {menuOpen && (
        <div
          className="menu"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => {
              setMenuOpen(false);
              onEdit(activity);
            }}
          >
            Edit
          </button>

          <button
            onClick={() => {
              setMenuOpen(false);
              onDelete(activity);
            }}
          >
            Delete
          </button>
        </div>
      )}

      <div
        className="color-dot"
        style={{ background: activity.color }}
      />

      <div className="activity-info">
        <h2>{activity.name}</h2>

        <p>
          Goal{" "}
          {goalHours > 0 && `${goalHours}h `}
          {goalMinutes > 0 && `${goalMinutes}m `}
          / {activity.period}
        </p>

        <p>
          Remaining {remainingHours}h {remainingMins}m
        </p>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${progress}%`,
              background: activity.color,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default ActivityCard;