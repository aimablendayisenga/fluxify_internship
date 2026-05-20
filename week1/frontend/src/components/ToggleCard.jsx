import { useState } from "react";

function ToggleCard() {
  const [show, setShow] = useState(false);

  return (
    <div className="state-card">
      <h2>Toggle Card</h2>

      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>

      {show && (
        <p className="toggle-text">
          This content can be shown or hidden.
        </p>
      )}
    </div>
  );
}

export default ToggleCard;