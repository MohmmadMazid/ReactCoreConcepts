import React, { useState } from "react";

function Arrayhandling() {
  const [arrElem, setArrElem] = useState(["love to code"]);

  const [item, setItem] = useState("");
  const handlechange = (e) => {
    setItem(e.target.value);
  };

  const handleclick = () => {
    setArrElem((prev) => {
      return [...prev, item];
    });
  };

  return (
    <div>
      <h1>Arary todo elements</h1>
      <input type="text" onChange={handlechange}></input>
      <br></br>
      <br></br>
      <button onClick={handleclick}>add</button>
      <ul>
        {arrElem.map((el, index) => (
          <li key={index}>{el}</li>
        ))}
      </ul>
    </div>
  );
}

export default Arrayhandling;
