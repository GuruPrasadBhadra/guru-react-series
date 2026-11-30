import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../silces/todoslice/TodoSlice"


export const store = configureStore({
  reducer: todoReducer,
});
