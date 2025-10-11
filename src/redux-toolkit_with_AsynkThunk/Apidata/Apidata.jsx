import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodo } from "../feature/slice.js";
const Apidata = () => {
  const dispatch = useDispatch();
  const { isloading, data, isError } = useSelector((store) => store.todo);
  //   console.log("data", data);
  //   console.log("isloading", isloading);
  //   console.log("isError", isError);

  useEffect(() => {
    dispatch(fetchTodo());
  }, []);
  return (
    <div>
      <div>
        <h1>All Api Data is Here</h1>

        {isloading ? (
          <div>
            <h1>Loading......</h1>
          </div>
        ) : (
          <>
            {data.map((todo) => {
              return (
                <div
                  key={todo.id}
                  style={{
                    border: "1px solid gray",
                    width: "300px",
                    margin: "20px",
                    padding: "0 20px",
                  }}
                >
                  <h4>userId:{todo.userId}</h4>
                  <h4>title:{todo.title}</h4>
                  <h4>completed:{todo.completed}</h4>
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
};

export default Apidata;
