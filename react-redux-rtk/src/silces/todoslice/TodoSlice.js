import { createSlice, nanoid, current } from "@reduxjs/toolkit";

const initialState = {
  todos: [{ id: "123", text: "hii Guru" }],
  editingTodo: null,
  iseditcompleted: false,
  // editingTodo: { editingTodotext: null, iseditcompleted: false, editingTodoId },
};

const todoSlice = createSlice({
  name: "todos",
  initialState: initialState,
  reducers: {
    todoAdded: (state, action) => {
      const getTodo = { id: nanoid(), text: action.payload };
      state.todos.push(getTodo);
    },
    todoRemove: (state, action) => {
      state.todos = state.todos.filter((elem) => elem.id !== action.payload);
    },
    editTodovalue: (state, action) => {
      //state.editingTodo=action.payload

      const editTodovalue = state.todos.find(
        (elem) => elem.id === action.payload,
      );

      state.editingTodo = editTodovalue;
      state.iseditcompleted = true;
    },
    todoUpdate: (state, action) => {
      const editedstate = state.todos.map((elem) => {
        return elem.id === action.payload.id
          ? { ...elem, text: action.payload.text }
          : elem;
      });

      state.todos = editedstate;
      state.iseditcompleted = false;
    },
  },
});

export const { todoAdded, todoRemove, todoUpdate, editTodovalue } =
  todoSlice.actions;
export default todoSlice.reducer;
