import { createBrowserRouter } from "react-router-dom";

import MainLayout from '../layouts/MainLayout';

import Home from "../pages/Home";
import Portofolio from "../pages/Portofolio";
import PortofolioJalumart from "../pages/PortofolioJalumart";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "portofolio",
        element: <Portofolio />,
      },
      {
        path: "portofolio/jalumart",
        element: <PortofolioJalumart />,
      },
    ],
  },
]);

export default router;