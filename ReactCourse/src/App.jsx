import Header from "./components/Header";
import Body from "./components/Body";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Error from "./components/Error";
import Footer from "./components/Footer";
import Restromenu from "./components/Restromenu";
import React, { lazy, Suspense } from "react";
import Shimmer from "./components/Shimmer";
import AboutTiitleShimmer from "./components/AboutTiitleShimmer";
import Login from "./pages/Login/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";

const Grocery = lazy(() => import("./components/Grocery"));
const AboutUs = lazy(() => import("./components/About"));
const Contact = lazy(() => import("./components/Contact"));

const Layout = () => {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
    errorElement: <Error />
  },
  {
    path: "/app",
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "home",
        element: <Body />
      },
      {
        path: "contact",
        element: (
          <Suspense fallback={<AboutTiitleShimmer />}>
            <Contact />
          </Suspense>
        )
      },
      {
        path: "aboutus",
        element: (
          <Suspense fallback={<AboutTiitleShimmer />}>
            <AboutUs />
          </Suspense>
        )
      },
      {
        path: "restromenu/:resId",
        element: <Restromenu />
      },
      {
        path: "grocery",
        element: (
          <Suspense fallback={<Shimmer />}>
            <Grocery />
          </Suspense>
        )
      }
    ]
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;