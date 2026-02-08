import { useState } from "react";
import "./Counter.css";
export default function Counter() {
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
    <div className="container">
      <h1>Counter App</h1>
      <div className="btn-group">
        <button className="dec" onClick={Decrement}>
          -
        </button>
        <p className="count">{count}</p>
        <button className="inc" onClick={Increment}>
          +
        </button>
      </div>
      <div className="reset">
        <button onClick={Reset}>Reset</button>
      </div>
    </div>
  );
}
