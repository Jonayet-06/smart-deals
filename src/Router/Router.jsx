import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from "../Components/Home/Home";
import RootLayout from "../Layouts/RootLayout";
import AllProducts from "../Components/AllProducts/AllProducts";
import Register from "../Components/Register/Register";
import MyProducts from "../MyProducts/MyProducts";
import MyBids from "../MyBids/MyBids";
import ProductDetails from "../Components/ProductDetails/ProductDetails";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/allProducts",
        Component: AllProducts,
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/myProducts",
        element: <MyProducts></MyProducts>,
      },
      {
        path: "/myBids",
        element: <MyBids></MyBids>,
      },
      {
        path: "/productDetails/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/products/${params.id}`),
        element: <ProductDetails></ProductDetails>,
      },
    ],
  },
]);

export default router;
