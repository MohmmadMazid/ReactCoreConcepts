import React, { useState } from "react";

const useCounter = (initialvalue = 100, step = 5) => {
  const [count, setCount] = useState(initialvalue);
  const handleIncrement = () => {
    setCount(count + step);
  };
  const handleDecrement = () => {
    setCount(count - step);
  };

  return { count, handleIncrement, handleDecrement };
};

export default useCounter;
