import React, { useEffect, useState } from "react";
import config from "./conf/config";
import { Header, Footer } from "./components/Index";
import { useDispatch } from "react-redux";
import authService from "./appwrite/services/authService";
import { login, logout } from "./slices/authslice";
import { Outlet } from "react-router-dom";
const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  const dispatch = useDispatch();

  // useEffect(() => {
  //   authService
  //     .getCurrentUser()
  //     .then((userdata) => {
  //       if (userdata) {
  //         dispatch(login(userdata));
  //       } else {
  //         logout();
  //       }
  //     })
  //     .finally(() => setIsLoading(false));
  // }, []);
  
  useEffect(() => {
  authService.getCurrentUser()
    .then((userData) => {
      if (userData) {
        dispatch(login(userData));
      } else {
        dispatch(logout());
      }
    }).finally(() => setIsLoading(false));;
}, []);
  return !isLoading ? (
    <>
      <Header />
      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  ) : (
    <div>Page is Loading</div>
  );
};

export default App;
