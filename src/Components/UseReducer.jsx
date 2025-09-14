import React, { useReducer } from "react";

export default function UseReducer() {
  let initialState = 0;
  const reducer = (state, action) => {
    switch (action.type) {
      case "increment": {
        return state + 1;
      }
      case "decrement": {
        return state - 1;
      }
      default: {
        return state;
      }
    }
  };
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <>
      <div>UseReducer</div>
      <div>
        <h1>Increment Count</h1>
        <h1>{state}</h1>
        <h1>Decrement Count</h1>
        <h1>{state}</h1>
      </div>
      <div>
        <button onClick={() => dispatch({ type: "increment" })}>+1</button>
        <button onClick={() => dispatch({ type: "decrement" })}>-1</button>
      </div>
    </>
  );
}
