import { useState } from "react";

const Usestate = function () {
  const [count, setCount] = useState(0);
  //updar funtion which is used to upate the any component variable

  const handleCount = () => {
    setCount((prevCount) => {
      setCount(prevCount + 1);
    });
  };
  return (
    <>
      <div>
        <h2>Use state React Hook</h2>
        <h1 className="count">+{count}</h1>
        <button className="btn" onClick={handleCount}>
          click me
        </button>
      </div>
    </>
  );
};

export default Usestate;
