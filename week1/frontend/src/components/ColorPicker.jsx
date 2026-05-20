import { useState } from "react";

function ColorPicker() {
  const [color, setColor] = useState("gray");

  return (
    <div className="state-card">
      <h2>Color Picker</h2>

      <div
        className="color-box"
        style={{ backgroundColor: color }}
      ></div>

      <div className="btn-group">
        <button onClick={() => setColor("red")}>Red</button>

        <button onClick={() => setColor("blue")}>Blue</button>

        <button onClick={() => setColor("green")}>Green</button>

        <button onClick={() => setColor("purple")}>Purple</button>
      </div>
    </div>
  );
}

export default ColorPicker;