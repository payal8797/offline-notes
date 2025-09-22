import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { AuthProvider } from "./state/AuthContent";
import App from "./App";
import Shell from "./routes/Shell";
import Login from "./routes/Login";
import Register from "./routes/Register";
import Admin from "./routes/Admin";
import "antd/dist/reset.css"; // AntD baseline styles

import "./styles/tokens.css";
import "./styles/global.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Shell /> }, // main shell (protected)
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "admin", element: <Admin /> }
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);
