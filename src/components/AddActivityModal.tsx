import { useEffect, useState } from "react";
import type { Activity } from "../types/Activity";

type Props = {
  activity?: Activity;
  onSave: (activity: Activity) => void;
  onCancel: () => void;
};

const colors = [
  "#22c55e",
  "#3b82f6",
  "#a855f7",
  "#ef4444",
  "#f97316",
  "#eab308",
];

function AddActivityModal({
  activity,
  onSave,
  onCancel,
}: Props) {
  const [name, setName] = useState("");
  const [goalHours, setGoalHours] = useState(1);
  const [period, setPeriod] =
    useState<"daily" | "weekly">("weekly");
  const [color, setColor] = useState(colors[0]);

  useEffect(() => {
    if (!activity) return;

    setName(activity.name);
    setGoalHours(activity.goalMinutes / 60);
    setPeriod(activity.period);
    setColor(activity.color);
  }, [activity]);

  function handleSave() {
    if (!name.trim()) return;

    onSave({
      id: activity?.id ?? Date.now(),
      name: name.trim(),
      goalMinutes: goalHours * 60,
      period,
      color,
    });
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>
          {activity ? "Edit Activity" : "New Activity"}
        </h2>

        <label>Name</label>

        <input
          className="text-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Goal (hours)</label>

        <input
          className="text-input"
          type="number"
          min={1}
          value={goalHours}
          onChange={(e) =>
            setGoalHours(Number(e.target.value))
          }
        />

        <label>Period</label>

        <div className="radio-row">
          <label>
            <input
              type="radio"
              checked={period === "daily"}
              onChange={() => setPeriod("daily")}
            />
            Daily
          </label>

          <label>
            <input
              type="radio"
              checked={period === "weekly"}
              onChange={() => setPeriod("weekly")}
            />
            Weekly
          </label>
        </div>

        <label>Color</label>

        <div className="color-row">
          {colors.map((c) => (
            <button
              key={c}
              type="button"
              className="color-choice"
              style={{
                background: c,
                outline:
                  color === c
                    ? "3px solid black"
                    : "none",
              }}
              onClick={() => setColor(c)}
            />
          ))}
        </div>

        <div className="button-row">
          <button onClick={onCancel}>
            Cancel
          </button>

          <button onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddActivityModal;