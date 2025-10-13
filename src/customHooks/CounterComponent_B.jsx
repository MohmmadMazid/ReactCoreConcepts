import React from "react";
import useCounter from "./usecounter";

const CounterComponent_B = () => {
  const { count, handleIncrement, handleDecrement } = useCounter(150, 3);
  return (
    <div>
      <h1>value of Count :{count}</h1>
      <button onClick={handleIncrement}>increment</button>
      <button onClick={handleDecrement}>decrement</button>
    </div>
  );
};

export default CounterComponent_B;
