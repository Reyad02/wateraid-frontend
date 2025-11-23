import { createBrowserRouter } from "react-router";
import UserLayout from "../src/layout/UserLayout";
import Home from "../src/pages/user/Home";
import FAQ from "../src/pages/user/FAQ";
import Registration from "../src/pages/user/Registration";
import AdminLayout from "../src/layout/AdminLayout";
import RegistrationDetails from "../src/pages/admin/RegistrationDetails";
import ProtectedRoute from "./ProtectedRoute";
import AdminLogin from "../src/pages/admin/AdminLogin";

const router = createBrowserRouter([
  {
    path: "/",
    element: <UserLayout />,
    children: [
      { index: true, Component: Home },
      { path: "faq", Component: FAQ },
      { path: "registration", Component: Registration },
    ],
  },
  {
    path: "/admin",
    element: <ProtectedRoute><AdminLayout /></ProtectedRoute>,
    children: [
      { index: true, Component: RegistrationDetails },
      {
        path: "dashboard",
        element: <h1>Dashboard Page is not created yet</h1>,
      },
      {
        path: "settings",
        element: <h1>Settings Page is not created yet</h1>,
      },
    ],
  },
  {
    path: "/admin-login",
    element: <AdminLogin />,
  }
]);

export default router;
