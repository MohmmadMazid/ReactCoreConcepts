// use reducer React Hook
// for managing the complex react hook it is the alternate of the useState

import React, { useReducer } from "react";

const UseReducer = () => {
  const initialState = 0;

  const reducer = (count, action) => {
    switch (action.type) {
      case "increment": {
        return count + 1;
      }
      case "decrement": {
        return count - 1;
      }
      case "incrementByAmount": {
        return count * 10;
      }
      case "zero": {
        return 0;
      }
    }
  };

  const [count, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <h1> Use Reducer React Hook </h1>
      <h2>Use Reducer State value ={count} </h2>
      <button onClick={() => dispatch({ type: "increment" })}>Inc++</button>
      <button onClick={() => dispatch({ type: "decrement" })}>Dec--</button>
      <button onClick={() => dispatch({ type: "incrementByAmount" })}>
        Inc*+
      </button>
      <button onClick={() => dispatch({ type: "zero" })}>Zero</button>
    </div>
  );
};

export default UseReducer;

/*import React, { useReducer } from "react";

function UseReducer() {
  const initialState = 0;
  function reducer(count, action) {
    switch (action) {
      case "increment":
        return count + 1;
      case "decrement":
        return count - 1;
    }
  }

  const [count, dispatch] = useReducer(reducer, initialState);
  return (
    <>
      <div>
        <h1>Use Reducer Reack Hook </h1>
        <p>
          This is react is used for managing the complex state mangement of the
          react app
        </p>
      </div>
      <div
        style={{
          backgroundColor: "red",
          color: "black",
          width: "60%",
          textAlign: "center",
        }}
      >
        <h1>{count}</h1>
        <button onClick={() => dispatch("increment")}>+1</button>
        <button onClick={() => dispatch("decrement")}>-1</button>
      </div>
    </>
  );
}

export default UseReducer;
*/
