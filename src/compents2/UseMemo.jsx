import React, { useMemo, useState } from "react";

function UseMemo() {
  const [count, setCount] = useState(10);
  const [val, setVal] = useState(0);

  const expensiveCall = useMemo(
    function counting() {
      for (let i = 0; i < 10000000; i++) {
        i++;
      }
      console.log("it will only when the value  of the count get changed");
      return count * 5000000;
    },
    [count]
  );

  // function counting() {
  //   for (let i = 0; i < 1000000000; ) {
  //     i++;
  //   }                                            //expensive calculation
  //   return count * 500000000000000;
  // }
  // counting();
  const handleCount = () => {
    console.log("count updated ");
    setCount((prev) => {
      return prev * 10;
    });
  };
  const handleVal = () => {
    console.log("valupdated ");

    setVal((prev) => {
      return prev + 1;
    });
  };
  return (
    <>
      <div>UseCallback</div>
      <div>
        <h1>Count : {count}</h1>
        <h1>val : {val}</h1>
        <h1>{expensiveCall}</h1>

        <button onClick={handleCount}>inc const </button>
        <button onClick={handleVal}>inc val</button>
      </div>
    </>
  );
}

export default UseMemo;

// this  is used for react page optimaztion
