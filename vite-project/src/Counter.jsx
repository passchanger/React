import { useState } from "react";
import "./Counter.css";
function Counter() {
  const [count, setCount] = useState(0);

  function Increment() {
    setCount(count + 1);
  }

  function Decrement() {
    setCount(count - 1);
  }

  function Reset() {
    setCount(0);
  }

  return (
    <div className="counter-container">
      <h1>Counter App</h1>

      <div className="btn-group">
        {count > 0 ? (
          <button className="inc" onClick={Decrement}>
            -
          </button>
        ) : null}

        <p className="count">{count}</p>

        <button className="dec" onClick={Increment}>
          +
        </button>
      </div>
      <div className="reset">
        <button onClick={Reset}>Reset</button>
      </div>
    </div>
  );
}

export default Counter;
