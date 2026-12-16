import { useState, useEffect } from "react";

function App() {
  const [seconds, setSeconds] = useState(30);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) {
      setIsRunning(false);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  const handleStart = () => {
    if (seconds <= 0 || timeLeft <= 0 || isRunning) return;
    setIsRunning(true);
  };

  const handleStop = () => {
    if (!isRunning) return;
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(seconds);
  };

  const handleChange = (e) => {
    const value = Math.max(0, Number(e.target.value));
    setSeconds(value);
    setTimeLeft(value);
    setIsRunning(false);
  };

  return (
    <div>
      <h1>Countdown Timer</h1>

      <label>Set Time (seconds): </label>

      <input
        type="number"
        min="0"
        value={seconds}
        onChange={handleChange}
      />

      <h2>Time Left: {timeLeft} seconds</h2>

      <button
        onClick={handleStart}
        disabled={isRunning || timeLeft <= 0}
      >
        Start
      </button>

      <button
        onClick={handleStop}
        disabled={!isRunning}
      >
        Stop
      </button>

      <button onClick={handleReset}>
        Reset
      </button>
    </div>
  );
}

export default App;