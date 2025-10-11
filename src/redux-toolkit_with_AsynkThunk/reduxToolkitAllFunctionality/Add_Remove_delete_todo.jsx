import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, removeTodo } from "../feature/slice";

const Add_Remove_delete_todo = () => {
  const [todo, setTodo] = useState({});
  const todos = useSelector((state) => state.todo.todo);
  console.log("todos inside the Add_Remove_delete_todo", todos);
  const dispatch = useDispatch();

  const handleInputField = (e) => {
    setTodo((prev) => {
      console.log(e.target.value);
      return { ...prev, [e.target.name]: e.target.value };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addTodo(todo));
    setTodo({
      name: "",
      title: "",
      description: "",
    });
  };

  const handleDeleteTodo = (id) => {
    dispatch(deleteTodo(id));
  };
  const handleRemoveTodo = () => {
    dispatch(removeTodo());
  };
  return (
    <div>
      <h1>Redux Toolkit Learning Process</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="enter name"
          onChange={handleInputField}
          name="name"
          value={todo.name}
        />
        <br />
        <br />
        <input
          type="text"
          placeholder="enter title"
          onChange={handleInputField}
          name="title"
          value={todo.title}
        />
        <br />
        <br />
        <input
          type="text"
          placeholder="enter description"
          onChange={handleInputField}
          name="description"
          value={todo.description}
        />
        <br />
        <br />
        <button>submit</button>
      </form>
      <h1>Data of data store</h1>
      <div>
        {todos.map((todo) => {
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
              <h3>{todo.name}</h3>
              <h3>{todo.title}</h3>
              <h3>{todo.description}</h3>
              <button onClick={() => handleDeleteTodo(todo.id)}>
                Delete Todo
              </button>
            </div>
          );
        })}
      </div>
      <button onClick={handleRemoveTodo}>Remove Todo</button>
    </div>
  );
};

export default Add_Remove_delete_todo;
