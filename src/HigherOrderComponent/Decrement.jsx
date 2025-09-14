import React from "react";
import HOC from "./HOC";

const Decrement = ({ count, decrement }) => {
  return (
    <div>
      <h1>Increment count is :{count} </h1>
      <button onClick={decrement}>decrement Count</button>
    </div>
  );
};

export default HOC(Decrement);
