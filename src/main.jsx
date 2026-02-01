import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

import LoginPage from "./pages/LoginPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import ExpensesPage from "./pages/ExpensesPage.jsx";
import ExpenseDetailPage from "./pages/ExpenseDetailPage.jsx";
import ExpenseFormPage from "./pages/ExpenseFormPage.jsx";
import NotFound from "./pages/NotFound.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/", element: <ProtectedRoute><ExpensesPage /></ProtectedRoute> },
      { path: "/expenses", element: <ProtectedRoute><ExpensesPage /></ProtectedRoute> },
      { path: "/expenses/:id", element: <ProtectedRoute><ExpenseDetailPage /></ProtectedRoute> },
      { path: "/expenses/new", element: <ProtectedRoute><ExpenseFormPage /></ProtectedRoute> },
      { path: "/expenses/:id/edit", element: <ProtectedRoute><ExpenseFormPage /></ProtectedRoute> },
      { path: "*", element: <NotFound /> }
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
