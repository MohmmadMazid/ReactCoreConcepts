import React from "react";
import { useState } from "react";
function Usestate() {
  const [val, setVal] = useState(0);
  const incrementCount = () => {
    setVal((prev) => {
      return prev + 1;
    });
  };

  const decrementCount = () => {
    if (val >= 0) {
      setVal((prev) => {
        return prev - 1;
      });
    }
  };
  return (
    <div>
      <h1>
        Making Count increment and decrement button using useState react hooks{" "}
      </h1>
      <h2>Count :{val}</h2>
      <button onClick={() => setVal(val + 1)}> click me</button>
      <button onClick={decrementCount}>decrement</button>
      <button onClick={incrementCount}>increment</button>
    </div>
  );
}

export default Usestate;
