import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { RouterProvider } from "react-router-dom";
import route from "./routing/routing.jsx";

createRoot(document.getElementById("root")).render(
  <RouterProvider router={route}></RouterProvider>,
);