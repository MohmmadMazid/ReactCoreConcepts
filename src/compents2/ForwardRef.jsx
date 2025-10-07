import React from "react";
import { forwardRef } from "react";
const ForwardRef = (props, myref) => {
  return (
    <div>
      <h2>Child Forward Ref</h2>
      <div>
        <input type="text" ref={myref} />
      </div>
    </div>
  );
};

export default forwardRef(ForwardRef);
