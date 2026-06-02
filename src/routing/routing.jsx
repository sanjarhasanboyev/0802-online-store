import { createBrowserRouter } from "react-router-dom";
import SiteLayout from "../layouts/SiteLayout";

const route = createBrowserRouter([
  {
    path: "/",
    element: <SiteLayout />,
  },
]);

export default route;