import React, { useRef, useState } from "react";

function UseRef() {
  const val = useRef(0);
  const [count, setCount] = useState(0);
  const [newval, setNewval] = useState(0);
  let value = 10;
  const handleCount = () => {
    val.current++;
    setCount((prev) => {
      return prev + 1;
    });
  };
  const colorchnge = useRef();

  const handlechngecolor = () => {
    colorchnge.current.style.color = "white";
    colorchnge.current.style.backgroundColor = "red";
  };
  const myfun = () => {
    return val.current++;
  };

  const hadleSetval = () => {
    setNewval((prev) => {
      return prev + 1;
    });
  };

  const handleValue = () => {
    console.log(value);
    return (value = value * 10);
  };
  return (
    <>
      <div ref={colorchnge}>UseRef Hook</div>
      <div>
        <h1>Prev Val:{newval}</h1>
        <h1>Count:{count}</h1>
        <h2>persist value = {val.current}</h2>
        <button onClick={handleCount}>+1</button>
        <button onClick={hadleSetval}>+1</button>
        <h1>myfun val : {myfun()}</h1>
      </div>
      <button onClick={handlechngecolor}>change color</button>
      <h1>value:{value}</h1>
      <button onClick={handleValue}>value</button>
    </>
  );
}

export default UseRef;

/*
import { useRef, useState } from "react";

function PersistValue() {
  const [count, setCount] = useState(0);
  const renderCount = useRef(0);

  // Update render count on each render
  renderCount.current++;  //here it is persisting the value in every re-render 
                            //as u are seeing the code in every re-render the value should be zero (0)
                            //but because of useRef hook it is persisting the value

  return (
    <div>
      <h2>Value Persistence with useRef</h2>
      <p>Button clicked: {count} times</p>
      <p>Component rendered: {renderCount.current} times</p>

      <button onClick={() => setCount(count + 1)}>Click me</button>
    </div>
  );
}

export default PersistValue;

 */
