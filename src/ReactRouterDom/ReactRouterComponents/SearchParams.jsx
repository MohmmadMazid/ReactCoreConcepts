import React from "react";
import { useSearchParams } from "react-router-dom";

const SearchParams = () => {
  const [searchParam, setSearchParam] = useSearchParams();
  //   console.log(searchParam.get("name"));
  //   console.log(searchParam.get("age"));
  //   console.log(searchParam.get("rollno"));
  const name = searchParam.get("name");
  const age = searchParam.get("age");
  const rollno = searchParam.get("rollno");
  // let arr = searchParam.getAll(name);
  //   console.log(arr);

  // this is for when you want to send the data to the backend after clicking the button

  const handleSearchQUery = () => {
    setSearchParam({ name: name, age: age, rollno: rollno });
  };

  /* this is for when you want to clear out the input box after sending the data or submtting the data */

  return (
    <div>
      <div>
        <h1>Use Search Params Reach Hook</h1>
        <h1>Name of the student is : {name} </h1>
        <h1>Age of the student is : {age} </h1>
        <h1>RollNO of the student is : {rollno} </h1>
      </div>
      <div>
        <input
          type="text"
          placeholder="enter first query"
          onChange={(e) => setSearchParam({ name: e.target.value })}
        ></input>
        <br></br>
        <input
          type="text"
          placeholder="enter second query"
          onChange={(e) => setSearchParam({ age: e.target.value })}
        ></input>
        <br></br>
        <input
          type="text"
          placeholder="enter third query"
          onChange={(e) => setSearchParam({ rollno: e.target.value })}
        ></input>
        <br></br>
        <button onClick={handleSearchQUery}>click me</button>
      </div>
    </div>
  );
};

export default SearchParams;
