import React, { useRef, useState } from "react";

const UseRef = () => {
  const refBtn = useRef(null);
  const refPare = useRef(null);
  const value = useRef(0);
  const [count, setCount] = useState(0);

  // console.log(refBtn.current);

  const handleClick = () => {
    refBtn.current.style.color = "red";
    refBtn.current.style.backgroundColor = "purple";
  };

  const handleParaStyle = () => {
    refPare.current.style.color = "yellow";
    refPare.current.style.backgroundColor = "blue";
  };

  const handleValue = () => {
    console.log("value of useRef is re-render", value.current);
    return (value.current = value.current + 1);
  };

  const handleCount = () => {
    setCount((prev) => {
      return prev + 1;
    });
  };
  return (
    <div>
      <div>
        <h2>UseRef React Hook </h2>
        <h3>Use Ref Value ={value.current} </h3>
        <h3>Count Value is ={count} </h3>

        <p ref={refPare}>
          This react hook is used for persisting the value accrosss the
          re-rendering and also used to access the dom element form the the dom
          tree
        </p>
        <button ref={refBtn} onClick={() => (handleClick(), handleParaStyle())}>
          click me
        </button>
        <br></br>
        <button onClick={handleValue}>inc value for useRef</button>
        <button onClick={handleCount}>inc value of count</button>
      </div>
    </div>
  );
};

export default UseRef;

// import { useRef, useState } from "react";

// const UseRef = () => {
//   const ref = useRef(0);
//   const [count, setCount] = useState(0);

//   const handleUpate = () => {
//     ref.current = ref.current + 1; // here it is persisting the value
//     console.log("component re-rendered");
//     setCount((prev) => {
//       return prev + 1; // if u use  useState then it will not persit the value across the re-render
//     });
//   };
//   return (
//     <>
//       <div>
//         <h1>Use Ref react Hook</h1>
//       </div>
//       <div>
//         <h1>{ref.current}</h1>
//         <h1>{count}</h1>
//         <button onClick={handleUpate}>click me</button>
//       </div>
//     </>
//   );
// };

// export default UseRef;
