import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../home/Home";
import Teachers from "../pages/Teachers/Teachers";
import About from "../components/About/About";
import Contact from "../pages/Contact/Contact";
import Gallery from "../pages/Gallery/Gallery";

export const router = createBrowserRouter([
  {
    path: "/",
    Component:RootLayout,
    children:[
      {
        index:true,
        Component:Home
      },
      {
        path:'/teachers',
        Component:Teachers
      },
      {
        path:'/about',
        Component:About
      },
      {
        path:'/contact',
        Component:Contact
      },
      {
        path:'/gallery',
        Component:Gallery
      }
    ]
  },
]);