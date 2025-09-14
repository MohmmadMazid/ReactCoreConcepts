import React from "react";

function UseCallBack({ count, handleCount }) {
  console.log("inside the use callback component");

  return (
    <div>
      <h1>Count : {count}</h1>
      <button onClick={handleCount}>+Count</button>
    </div>
  );
}
export default React.memo(UseCallBack);
