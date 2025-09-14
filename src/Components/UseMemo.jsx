import React, { useState, useMemo } from "react";

function ExpensiveCalculationExample() {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(5);
  console.time("test");

  // Simulate a heavy calculation by looping 1 million times
  const expensiveCalculation = (num) => {
    console.log("Running expensive calculation...");
    let result = 0;
    for (let i = 1; i < 10000000; i++) {
      result += num * i;
    }
    return result;
  };

  // expensiveCalculation(number);

  // Memoize the result to avoid unnecessary recalculations
  const memoizedResult = useMemo(() => expensiveCalculation(number), [number]);
  // const memoizedResult1 = useMemo(() => {
  //   console.log("running because its dependencies has changed");
  // });

  console.timeLog("test");
  return (
    <div>
      <h2>Expensive Calculation with useMemo</h2>
      <p>Number: {number}</p>
      <p>Result of Expensive Calculation: {memoizedResult}</p>
      {/* <p>Result of Expensive Calculation: {memoizedResult1}</p> */}
      <button onClick={() => setCount(count + 1)}>
        Increment Count: {count}
      </button>
      <button onClick={() => setNumber(number + 1)}>
        Increment Number: {number}
      </button>
    </div>
  );
}

export default ExpensiveCalculationExample;
