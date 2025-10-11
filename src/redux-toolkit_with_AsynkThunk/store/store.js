import { configureStore } from "@reduxjs/toolkit";
import fetchTodo from "../feature/slice";
const store = configureStore({
  reducer: {
    todo: fetchTodo,
  },
});

export default store;
