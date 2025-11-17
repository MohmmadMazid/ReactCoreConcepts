import React, { useCallback, useState } from "react";
import ComponentForCallback from "./contextApi/ComponentForCallback";
// import Usestate from "./UseState";
function UseCallback() {
  let [count, setCount] = useState(0);
  const [val, setVal] = useState(1);

  const handleCount = () => {
    setCount((prev) => {
      return prev + 1;
    });
  };
  const handleVal = () => {
    setVal((prev) => {
      return prev + 1;
    });
  };

  // function for hanlding and checking the use callback  fuction
  // it will run evry time bcz reference of the function is changeing on every rendering
  //   function multipl() {
  //     return count * 5;
  //   }

  // now using the call back function
  const multipl = useCallback(() => {
    console.log("comopo runing");
    return (count = count * 10);
  }, [count]);
  // console.log("value of mulitply is  = ", multipl());

  return (
    <>
      <div>
        UseCallback use for moized the function and prevet from unnecessary
        re-rendering of functon and prevent to make different-different
        reference of the function
      </div>
      <ComponentForCallback multipl={multipl} />
      <div>
        <h3>Count : {count}</h3>
        <h3>Val : {val}</h3>
      </div>
      <div>
        <button onClick={handleCount}>inc Count</button>
        <button onClick={handleVal}>inc Val</button>
      </div>
    </>
  );
}

export default UseCallback;
