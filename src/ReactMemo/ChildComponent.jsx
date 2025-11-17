import React from "react";
import { memo } from "react";
const ChildComponent = ({ count }) => {
  console.log("child component re-renderd");
  return (
    <div>
      <div>
        <h2>My Child Component</h2>
        <h3>Count inside the Child Component : {count} </h3>
      </div>
    </div>
  );
};

// export default React.memo(ChildComponent);
export default memo(ChildComponent);
