import React from "react";

function ComponentForCallback({ multipl }) {
  console.log("component is re-rendering ");
  return (
    <>
      <div>
        <h1>ComponentForCallback {multipl()} </h1>
      </div>
    </>
  );
}

export default React.memo(ComponentForCallback);
