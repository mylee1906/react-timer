import React, { useState, useRef } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [splits, setSplits] = useState([]);

  const intervalRef = useRef(null);

  const handleStart = () => {
    if (isRunning) return;

    setIsRunning(true);

    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 10);
    }, 10);
  };

  const handleStop = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setTime(0);
    setSplits([]);
  };

  const handleSplit = () => {
    if (!isRunning) return;
    setSplits((prev) => [...prev, time]);
  };

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0",
    )}:${String(centiseconds).padStart(2, "0")}`;
  };

  return (
    <div className="app">
      <h1 className="title">React Timer</h1>

      <div className="timer">{formatTime(time)}</div>

      <div className="buttons">
        <button onClick={handleStart} disabled={isRunning}>
          Start
        </button>

        <button onClick={handleStop}>Stop</button>

        <button onClick={handleReset}>Reset</button>

        <button onClick={handleSplit} disabled={!isRunning}>
          Split
        </button>
      </div>

      <div className="splits">
        <h2>Splits</h2>

        {splits.length === 0 ? (
          <p>No splits yet</p>
        ) : (
          splits.map((t, index) => (
            <div key={index} className="split-item">
              Lap {index + 1}: {formatTime(t)}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
