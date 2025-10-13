import React from "react";
import useCounter from "./usecounter";
import CounterComponent_B from "./CounterComponent_B";

const CounterComponentA = () => {
  const { count, handleDecrement, handleIncrement } = useCounter();
  return (
    <div>
      <h1>Value of Count : - {count}</h1>
      <button onClick={handleIncrement}>increment</button>
      <button onClick={handleDecrement}>decrement</button>
      <CounterComponent_B />
    </div>
  );
};

export default CounterComponentA;
