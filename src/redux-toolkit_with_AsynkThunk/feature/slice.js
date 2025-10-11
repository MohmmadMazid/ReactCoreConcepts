import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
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
  reducers: {},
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
      (state.isloading = false), (state.isError = null);
    });
  },
});

export default todoSlice.reducer;
