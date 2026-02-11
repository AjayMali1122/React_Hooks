import { useState, useRef } from "react";

function Stopwatch() {
  const [time, setTime] = useState(0);
  const intervalRef = useRef(null);

  const start = () => {
    if (intervalRef.current !== null) return; // already running

    intervalRef.current = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);
  };

  const stop = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const reset = () => {
    stop();
    setTime(0);
  };

  const box = {
    textAlign: "center",
    marginTop: "60px",
    fontFamily: "Arial",
  };

  const btn = {
    padding: "10px 16px",
    margin: "5px",
    cursor: "pointer",
  };

  return (
    <div style={box}>
      <h2>Stopwatch</h2>
      <h1>{time} sec</h1>

      <button style={btn} onClick={start}>Start</button>
      <button style={btn} onClick={stop}>Stop</button>
      <button style={btn} onClick={reset}>Reset</button>
    </div>
  );
}

export default Stopwatch;
