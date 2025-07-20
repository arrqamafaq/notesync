import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./index.css";
import App from "./App.tsx";
import LoginPage from "./pages/login/login-page.tsx";
import RegisterPage from "./pages/register/register-page.tsx";
import { AuthProvider } from "./context/auth/auth-provider.tsx";
import DashboardPage from "./pages/dashboard/dashboard-page.tsx";
import ProtectedRoute from "./components/protected-route.tsx";

const routes = [
  { path: "/", element: <App /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    ),
  },
];

const router = createBrowserRouter(routes);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
