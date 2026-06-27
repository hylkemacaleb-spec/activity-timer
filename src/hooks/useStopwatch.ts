import { useEffect, useState } from "react";

export function useStopwatch() {
  const [running, setRunning] = useState(false);

  const [elapsedSeconds, setElapsedSeconds] =
    useState(0);

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setElapsedSeconds((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  function start() {
    setRunning(true);
  }

  function pause() {
    setRunning(false);
  }

  function reset() {
    setRunning(false);
    setElapsedSeconds(0);
  }

  return {
    elapsedSeconds,
    running,
    start,
    pause,
    reset,
  };
}