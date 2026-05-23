import { createBrowserRouter } from "react-router-dom";
import Layout from "./Layout";

const route  = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>
    }
])

export default route;