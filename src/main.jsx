import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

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
      { path: "/", element: <ExpensesPage /> },
      { path: "/expenses", element: <ExpensesPage /> },
      { path: "/expenses/:id", element: <ExpenseDetailPage /> },
      { path: "/expenses/new", element: <ExpenseFormPage /> },
      { path: "/expenses/:id/edit", element: <ExpenseFormPage /> },
      { path: "*", element: <NotFound /> }
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
