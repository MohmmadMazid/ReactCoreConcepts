import React from "react";

const ChildA = ({ count }) => {
  return (
    <div>
      <h1>This is child A component</h1>
      <h3>Count value inside the child A component ={count} </h3>
    </div>
  );
};

export default ChildA;
