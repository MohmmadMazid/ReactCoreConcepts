import React, { useEffect } from "react";
import { useState } from "react";
function UseEffect() {
  const [val, setVal] = useState(0);
  const [count, setCount] = useState(1);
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
  useEffect(() => {
    console.log(" user count mounted");
    setCount((prev) => {
      return prev * 10;
    });
  }, []);

  useEffect(() => {
    return function () {
      console.log("count unmounted");
    };
  }, [val]);

  return (
    <div>
      <h1>{count}</h1>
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

export default UseEffect;
