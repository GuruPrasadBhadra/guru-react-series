import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todos: [{ id: "aahhah", text: "hii Guru" }],
};

const todoSlice = createSlice({
  name: "todos",
  state: initialState,
  reducers: {
    todoAdded: (state, action) => {
      const getTodo = { id: nanoid(), text: action.payload };
      state.todos.push(getTodo);
    },
  },
});

export const { todoAdd } = todoSlice.actions;
export default todoSlice.reducer;
