import { createAsyncThunk, createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todo: [
    {
      id: nanoid(),
      name: "demo",
      title: "my title",
      description: "my description",
    },
  ],
  data: [],
  isloading: false,
  isError: null,
};

export const fetchTodo = createAsyncThunk("fetchTodo", async () => {
  let data = await fetch("https://jsonplaceholder.typicode.com/todos");
  //   console.log(data.json());
  return data.json();
});

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      //   let data = action.payload;
      let { name, title, description } = action.payload;
      let newTodo = { id: nanoid(), name, title, description };
      state.todo.push(newTodo);
    },
    deleteTodo: (state, action) => {
      let id = action.payload;
      state.todo = state.todo.filter((item) => item.id !== id);
    },
    removeTodo: (state) => {
      state.todo = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTodo.rejected, (state, action) => {
      state.isloading = true;
      state.isError = action.error.message;
    });
    builder.addCase(fetchTodo.pending, (state) => {
      state.isloading = true;
      state.isError = null;
    });
    builder.addCase(fetchTodo.fulfilled, (state, action) => {
      state.data = action.payload;
      state.isloading = false;
      state.isError = null;
    });
  },
});
export const { addTodo, deleteTodo, removeTodo } = todoSlice.actions;
export default todoSlice.reducer;
