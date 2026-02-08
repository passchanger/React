import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset } from "./CounterSlice";

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Redux Counter</h1>

      <button onClick={() => dispatch(increment())}>+</button>
      <h2>{count}</h2>
      <button onClick={() => dispatch(decrement())}>-</button>
      <div>
        <button onClick={() => dispatch(reset())}>Reset</button>
      </div>
    </div>
  );
}

export default App;
