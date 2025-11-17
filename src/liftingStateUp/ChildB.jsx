import React from "react";

const ChildA = ({ setCount }) => {
  const handleCount = () => {
    setCount((prev) => {
      return prev + 1;
    });
  };
  return (
    <div>
      <h1>This is child A component</h1>
      {/* <h3>Count value inside the child A component ={count} </h3> */}
      <button onClick={handleCount}>click me</button>
    </div>
  );
};

export default ChildA;
