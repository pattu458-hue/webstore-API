import { useReducer, useState } from "react";
import "./App.css";

function App() {

  const [count, setCount] = useState(0);
   let COUNTER_ACTION={
    INCREMENT:"increment",
    DECREMENT:"decrement",
    RESET:"reset"
   }
  const reducer = (state,counterAction) => {
    switch (state,counterAction.type) {
      case COUNTER_ACTION.INCREMENT:
        return { ...state, count: state.count + 1 };

      case COUNTER_ACTION.DECREMENT:
        return { ...state, count: state.count - 1 };

      case COUNTER_ACTION.RESET:
        return { ...state, count: 0 };

      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <>
      <h1>Use Reducer Hook</h1>

      <div className="card">

        {/* useState Example */}
        <button onClick={() => setCount(count + 1)}>
          Increase
        </button>
        <p>{count}</p>

        <hr />

        {/* useReducer Example */}
        <button onClick={() => dispatch({ type: "increment" })}>
          Increment
        </button>

        <button onClick={() => dispatch({ type: "decrement" })}>
          Decrement
        </button>

        <button onClick={() => dispatch({ type: "reset" })}>
          Reset
        </button>

        <p>{state.count}</p>

      </div>
    </>
  );
}

export default App;