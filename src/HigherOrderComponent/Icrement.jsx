import React from "react";
import HOC from "./HOC";

const Icrement = ({ count, increment }) => {
  return (
    <div>
      <h1>Increment Count is :{count} </h1>
      <button onClick={increment}>Increment Count</button>
    </div>
  );
};

export default HOC(Icrement);
