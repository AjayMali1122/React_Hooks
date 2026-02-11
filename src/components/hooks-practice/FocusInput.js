import { useRef } from "react";

function FocusInput() {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  const box = {
    textAlign: "center",
    marginTop: "60px",
    fontFamily: "Arial",
  };

  const inputStyle = {
    padding: "8px",
    margin: "10px",
    width: "220px",
  };

  const btn = {
    padding: "8px 16px",
    cursor: "pointer",
  };

  return (
    <div style={box}>
      <h2>Focus Input</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Type here..."
        style={inputStyle}
      />

      <br />

      <button style={btn} onClick={focusInput}>
        Focus Input
      </button>
    </div>
  );
}

export default FocusInput;
