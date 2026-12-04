import { configureStore } from "@reduxjs/toolkit";
import authSlice from "../slices/authslice"

 const store=configureStore({
    reducer:{authSlice}
})

export default store