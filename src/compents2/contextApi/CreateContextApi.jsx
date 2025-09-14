import React, { createContext } from "react";
import ChildA from "./ChildA"; // ✅ Correct name

const myContext = createContext();

function CreateContextApi() {
  const myDetails = {
    name: "Mazid Mansury",
    age: 24,
    college: "Global Institute of Information Technology",
    course: "Master of Computer Application",
  };

  return (
    <myContext.Provider value={myDetails}>
      <ChildA />
    </myContext.Provider>
  );
}

export { CreateContextApi, myContext };
