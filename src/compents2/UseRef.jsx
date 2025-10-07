import React, { useEffect, useRef, useState } from "react";
import ForwardRef from "./ForwardRef";

// const UseRef = () => {
//   const refBtn = useRef(null);
//   const refPare = useRef(null);
//   const value = useRef(0);
//   const [count, setCount] = useState(0);

//   // console.log(refBtn.current);

//   const handleClick = () => {
//     refBtn.current.style.color = "red";
//     refBtn.current.style.backgroundColor = "purple";
//   };

//   const handleParaStyle = () => {
//     refPare.current.style.color = "yellow";
//     refPare.current.style.backgroundColor = "blue";
//   };

//   const handleValue = () => {
//     console.log("value of useRef is re-render", value.current);
//     return (value.current = value.current + 1);
//   };

//   useEffect(() => {
//     console.log("component re-rendered");
//   });

//   const handleCount = () => {
//     setCount((prev) => {
//       return prev + 1;
//     });
//   };

//   return (
//     <div>
//       <div>
//         <h2>UseRef React Hook </h2>
//         <h3>Use Ref Value ={value.current} </h3>
//         <h3>Count Value is ={count} </h3>

//         <p ref={refPare}>
//           This react hook is used for persisting the value accrosss the
//           re-rendering and also used to access the dom element form the the dom
//           tree
//         </p>
//         <button ref={refBtn} onClick={() => (handleClick(), handleParaStyle())}>
//           click me
//         </button>
//         <br></br>
//         <button onClick={() => handleValue()}>inc value for useRef</button>
//         <button onClick={handleCount}>inc value of count</button>
//       </div>
//     </div>
//   );
// };

// export default UseRef;

// import { useRef, useState } from "react";

const UseRef = () => {
  const ref = useRef(0);
  const [count, setCount] = useState(0);
  const myref = useRef();

  const handleUpate = () => {
    // ref.current = ref.current + 1; // here it is persisting the value
    console.log("component re-rendered");
    setCount((prev) => {
      return prev + 1; // if u use  useState then it will not persit the value across the re-render
    });
  };

  const handleValue = () => {
    ref.current = ref.current + 1;
    console.log(
      "component will not re-render when state will be updated /null becasuse it persits the value acrooss re-render and when the state will change then it will show the persits value"
    );
  };

  const handleClick = () => {
    myref.current.value = "mazid mansury";
  };
  return (
    <>
      <div>
        <h1>Use Ref react Hook</h1>
      </div>
      <div>
        <h1>Value:{ref.current}</h1>
        <h1>Count{count}</h1>
        <button onClick={handleUpate}>click for count</button>
        <button onClick={handleValue}>click for value</button>
      </div>

      <div>
        <h1>Here i am using the concepts of the forwardred</h1>
        <ForwardRef ref={myref} />
        <button onClick={() => handleClick()}>click</button>
      </div>
    </>
  );
};

export default UseRef;
