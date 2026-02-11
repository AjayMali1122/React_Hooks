import { useState } from "react";

function Toggle() {
  const [show, setShow] = useState(true);

  const box = {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial",
  };

  const btn = {
    padding: "10px 18px",
    marginTop: "20px",
    fontSize: "16px",
    cursor: "pointer",
  };

  return (
    <div style={box}>
      <h2>Toggle Visibility</h2>

      {/* Paragraph */}
      {show && (
        <p>
          This is a sample text. Click button to hide or show this paragraph.
        </p>
      )}

      {/* Button */}
      <button style={btn} onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export default Toggle;
