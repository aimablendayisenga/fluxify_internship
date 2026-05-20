import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <div className="state-card">
      <h2>Counter</h2>

      <h1>{count}</h1>

      <div className="btn-group">
        <button onClick={increase}>+</button>

        <button onClick={decrease}>-</button>
      </div>
    </div>
  );
}

export default Counter;