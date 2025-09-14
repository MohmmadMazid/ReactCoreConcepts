import React, { useContext } from "react";
import { myContext } from "./CreateContextApi";
function ChildD() {
  const data = useContext(myContext);
  console.log(data);
  return (
    <>
      <div> inside the ChildD</div>
      <div style={{ backgroundColor: "purple" }}>
        Data coming from the parent to patent componet
        <h1>{data.name}</h1>
        <h1>{data.age}</h1>
        <h1>{data.college}</h1>
        <h1>{data.course}</h1>
      </div>
    </>
  );
}

export default ChildD;
