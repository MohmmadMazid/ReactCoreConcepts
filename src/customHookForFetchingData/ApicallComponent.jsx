import React from "react";
import useFetch from "./useFetch";

const ApicallComponent = () => {
  // const url = "https://dummyjson.com/products";
  // const apidata = useFetch(url);
  const userdata = useFetch("https://jsonplaceholder.typicode.com/users");
  console.log(userdata);
  return (
    <div>
      <div>
        {/* {userdata.map((user) => {
          return (
            <div key={user.id}>
              <h3>Username:{user.name}</h3>
            </div>
          );
        })} */}
      </div>
    </div>
  );
};

export default ApicallComponent;
