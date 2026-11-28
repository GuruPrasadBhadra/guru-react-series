import { useState } from "react";
import Login from "./components/login/Login";
import "./App.css";
import UsercontextProvider from "./components/context/UsercontextProvider";
import Profile from "./components/profile/Profile";

function App() {

  return (
    <>
      <UsercontextProvider >
        <Login/>
        <Profile/>
      </UsercontextProvider>
    </>
  );
}

export default App;
