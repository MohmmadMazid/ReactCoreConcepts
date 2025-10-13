import React, { useCallback, useState } from "react";
import ChildComponent from "./ChildComponent";

const ParentComponent = () => {
  const [count, setCount] = useState(0);
  const [val, setVal] = useState(0);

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

  // this is for the callBack hook for memoizating the function that prevent un-necessary re-rendering

  //   const demofun = useCallback(() => {
  //     console.log("demo function inside the parent component");
  //   }, []);
  return (
    <div>
      <div>
        <h1>My Parent Componet </h1>
      </div>
      <div>
        <h2>Count value is : {count} </h2>
        <h2>Value of Val is :{val} </h2>
        <button onClick={handleCount}>Count++</button>
        <button onClick={handleVal}>Val++</button>
      </div>
      {/* <ChildComponent count={count} fun={demofun} /> */}
      <ChildComponent count={count} />
      {/* this will re-render the child component */}
      {/* because when the props will change then the child component will re-renderd */}
      {/* <ChildComponent count={count} /> */}
      {/* this will not re-render the child component because we are notpassing any data o the child component */}
    </div>
  );
};

export default ParentComponent;
