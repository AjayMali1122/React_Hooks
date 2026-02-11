import { useState } from "react";

function ColorChanger() {
  const [color, setColor] = useState("white");

  const box = {
    height: "100vh",
    textAlign: "center",
    paddingTop: "50px",
    fontFamily: "Arial",
    backgroundColor: color,
    transition: "0.3s",
  };

  const btn = {
    padding: "10px 16px",
    margin: "6px",
    border: "none",
    cursor: "pointer",
    color: "white",
  };

  return (
    <div style={box}>
      <h2>Background Color Changer</h2>
      <h3>Current Color: {color}</h3>

      <button style={{ ...btn, backgroundColor: "red" }} onClick={() => setColor("red")}>
        Red
      </button>

      <button style={{ ...btn, backgroundColor: "blue" }} onClick={() => setColor("blue")}>
        Blue
      </button>

      <button style={{ ...btn, backgroundColor: "green" }} onClick={() => setColor("green")}>
        Green
      </button>

      <button style={{ ...btn, backgroundColor: "gold", color: "black" }} onClick={() => setColor("yellow")}>
        Yellow
      </button>

      <button style={{ ...btn, backgroundColor: "purple" }} onClick={() => setColor("purple")}>
        Purple
      </button>
    </div>
  );
}

export default ColorChanger;
