import React, { useState } from "react";

// Higher Order Component
const HOC = (OldComponent) => {
  const NewComponent = (props) => {
    const [count, setCount] = useState(0);

    const handleIncrement = () => setCount((prev) => prev + 1);
    const handleDecrement = () => setCount((prev) => prev - 1);

    return (
      <OldComponent
        {...props} // pass down any props
        count={count}
        increment={handleIncrement}
        decrement={handleDecrement}
      />
    );
  };

  return NewComponent; // ✅ Return the component, not JSX
};

export default HOC;
