import { createBrowserRouter, Navigate } from "react-router";
import AuthLayout from "../Layout/AuthLayout";
import DashboardLayout from "../Layout/DashboardLayout";
import Login from "../pages/Auth/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import Users from "../pages/Dashboard/Users";
import Categories from "../pages/Dashboard/Categories";
import SubCategories from "../pages/Dashboard/SubCategories";
import Revenue from "../pages/Dashboard/Revenue";
import ServiceProviders from "../pages/Dashboard/ServiceProviders";

import PrivateRoute from "./PrivateRoute";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/login" replace />,
      },
      {
        path: "login",
        element: <Login />,
      }

    ],
  },
  {
    path: "/dashboard",
    element: <PrivateRoute />,
    children: [
      {
        path: "",
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: "users",
            element: <Users />,
          },
          {
            path: "providers",
            element: <ServiceProviders />,
          },
          {
            path: "categories",
            element: <Categories />,
          },
          {
            path: "subcategories",
            element: <SubCategories />,
          },
          {
            path: "revenue",
            element: <Revenue />,
          }
        ],
      },
    ],
  },

  {
    path: "*",
    element: <Navigate to="/login" replace />,
  }
]);


