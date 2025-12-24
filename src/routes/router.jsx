import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../home/Home";
import Contact from "../pages/Contact/Contact";
import Gallery from "../pages/Gallery/Gallery";
import About from "../pages/About/About";
import Error404 from "../components/Error404/Error404";

import Teachers from "../pages/Teachers/Teachers";
import SignUp from "../pages/auth/SignUp/SignUp";
import Login from "../pages/auth/Login/Login";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <Error404></Error404>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/teachers",
        Component: Teachers,
      },
      {
        path: "/about",
        Component: About,
      },
      {
        path: "/contact",
        Component: Contact,
      },
      {
        path: "/gallery",
        Component: Gallery,
      },
      {
        path:'/signup',
        Component:SignUp
      },
      {
        path:'/login',
        Component:Login
      }
    ],
  },
]);
