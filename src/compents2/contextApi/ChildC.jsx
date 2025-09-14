import React, { useContext } from "react";
import ChildD from "./ChildD";
import { countContext } from "./ContextApiComponent";

function ChildC() {
  const count = useContext(countContext);
  return (
    <>
      <div> In side child ChildC </div>
      <div> In side child Count value is = {count} </div>
      {/* <ChildD /> */}
    </>
  );
}

export default ChildC;
