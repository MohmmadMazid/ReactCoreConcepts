import React, { useState } from "react";
import ChildA from "./ChildA";
import ChildB from "./ChildB";

const ListingStateUp = () => {
  const [count, setCount] = useState(0);
  return (
    <div>
      <div>
        <h1>We are Learing Liting State Up</h1>
        <h1>This is My parent Component</h1>
        <h3>Count Value inside the parent component ={count} </h3>
        <ChildA count={count} />
        <ChildB setCount={setCount} />
      </div>
    </div>
  );
};

export default ListingStateUp;
