import React, { createContext, useState } from "react";
import ChildC from "./ChildC";
import ChildA from "./ChildA";

export const countContext = createContext();
const ContextApiComponent = () => {
  const [count, setCount] = useState(0);

  const handleCount = () => {
    setCount((prev) => {
      return prev + 1;
    });
  };

  return (
    <div>
      <div>
        <h1>ContextApiComponent</h1>
        <button onClick={handleCount}>inc++</button>
      </div>
      <countContext.Provider value={count}>
        <ChildA />
      </countContext.Provider>
    </div>
  );
};

export default ContextApiComponent;
