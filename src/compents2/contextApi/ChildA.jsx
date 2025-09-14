import React from "react";
import ChildB from "./ChildB";

function ChildA() {
  return (
    <>
      <div>Inside the ChildA</div>
      <ChildB />
    </>
  );
}

export default ChildA;
