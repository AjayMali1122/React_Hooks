import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const box = {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial",
  };

  const number = {
    fontSize: "50px",
    margin: "20px",
  };

  const btn = {
    padding: "10px 18px",
    margin: "5px",
    fontSize: "16px",
    cursor: "pointer",
  };

  return (
    <div style={box}>
      <h2>Counter App</h2>

      <div style={number}>{count}</div>

      <button style={btn} onClick={() => setCount(count + 1)}>
        +1
      </button>

      <button
        style={btn}
        onClick={() => count > 0 && setCount(count - 1)}
        disabled={count === 0}
      >
        -1
      </button>

      <button style={btn} onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default Counter;
