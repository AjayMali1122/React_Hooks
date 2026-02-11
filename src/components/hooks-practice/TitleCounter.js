import { useState, useEffect } from "react";

function TitleCounter() {
  const [count, setCount] = useState(0);

  // title update
  useEffect(() => {
    document.title = "Count: " + count;
  }, [count]); // count बदलला की चालेल

  const box = {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial",
  };

  const btn = {
    padding: "10px 18px",
    margin: "5px",
    fontSize: "16px",
    cursor: "pointer",
  };

  return (
    <div style={box}>
      <h2>Title Counter</h2>
      <h1>{count}</h1>

      <button style={btn} onClick={() => setCount(count + 1)}>+1</button>

      <button
        style={btn}
        onClick={() => count > 0 && setCount(count - 1)}
        disabled={count === 0}
      >
        -1
      </button>

      <button style={btn} onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default TitleCounter;
