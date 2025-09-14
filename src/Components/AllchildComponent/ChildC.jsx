import { useContext } from "react";
import { ChildData } from "../../App";
function ChildC() {
  const userdata = useContext(ChildData);
  return (
    <div>
      <h1>ChildC</h1>
      <h1>Using he use context in this child file</h1>
      <h1>Userdata :{userdata}</h1>
    </div>
  );
}

export default ChildC;
