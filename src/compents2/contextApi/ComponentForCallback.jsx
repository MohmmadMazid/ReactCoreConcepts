import React from "react";

function ComponentForCallback({ multipl }) {
  console.log("component is re-rendering ");
  return (
    <>
      <div>ComponentForCallback {multipl()}</div>
    </>
  );
}

export default React.memo(ComponentForCallback);
