import { useState, useEffect } from "react";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // cleanup (important)
    return () => clearInterval(id);
  }, []);

  const box = {
    textAlign: "center",
    marginTop: "60px",
    fontFamily: "Arial",
  };

  return (
    <div style={box}>
      <h2>Live Clock</h2>
      <h1>
        {time.toLocaleTimeString()}
      </h1>
    </div>
  );
}

export default Clock;
