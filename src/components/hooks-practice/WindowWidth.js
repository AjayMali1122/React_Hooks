import { useState, useEffect } from "react";

function WindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    // cleanup (very important)
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // device type
  let device = "Desktop";
  if (width < 768) device = "Mobile";
  else if (width <= 1024) device = "Tablet";

  const box = {
    textAlign: "center",
    marginTop: "60px",
    fontFamily: "Arial",
  };

  return (
    <div style={box}>
      <h2>Window Width Tracker</h2>
      <h1>{width}px</h1>
      <h3>{device}</h3>
    </div>
  );
}

export default WindowWidth;
