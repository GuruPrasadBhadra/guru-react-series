import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createRoutesFromElements, Route, RouterProvider } from "react-router";
import { createBrowserRouter } from "react-router";
import Layout from "./componets/layout/Layout.jsx";
import Home from "./componets/home/Home.jsx";
import About from "./componets/about/About.jsx";
import Cotact from "./componets/contact/Cotact.jsx";
import Profile from "./componets/profile/Profile.jsx";
// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Layout />,
//     children: [
//       {
//         path: "",
//         element: <Home />,
//       },
//       {
//         path: "about/:userid",
//         element: <About />,
//       },
//       {
//         path: "contact",
//         element: <Cotact />,
//       },
//        {
//         path: "profile/:profileid",
//         element: <Profile />,
//       },
//     ],
//   },
// ]);


const router = createBrowserRouter(createRoutesFromElements(
  <Route path="/" element={<Layout/>}>
     <Route path="" element={<Home/>}/>
     <Route path="about" element={<About/>}/>
     <Route path="contact" element={<Cotact/>}/>
     <Route path="profile/:profileid" element={<Profile/>}/>
     
  </Route>
))

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />,
);
