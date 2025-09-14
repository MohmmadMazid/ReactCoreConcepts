import React from "react";
import ChildC from "./ChildC";

function ChildB() {
  return (
    <>
      <div>inside the ChildB</div>;
      <ChildC />
    </>
  );
}

export default ChildB;
