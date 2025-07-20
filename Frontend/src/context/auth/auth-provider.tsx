import { useState, useEffect } from "react";
import { AuthContext, type Auth } from "./auth-context";

interface AuthProviderProps {
  children: React.ReactNode;
}

// Create the provider component
export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [auth, setAuth] = useState<Auth | null>(() => {
    const authData = localStorage.getItem("auth");
    return authData ? JSON.parse(authData) : null;
  });

  useEffect(() => {
    if (auth) {
      localStorage.setItem("auth", JSON.stringify(auth));
    } else {
      localStorage.removeItem("auth");
    }
  }, [auth]);

  const login = (data: Auth) => {
    setAuth(data);
  };

  const logout = () => {
    setAuth(null);
  };

  const getToken = () => {
    return auth?.token || null;
  };

  const getCurrentUser = () => {
    return auth?.user || null;
  };

  return <AuthContext.Provider value={{ auth, login, logout, getCurrentUser, getToken }}>{children}</AuthContext.Provider>;
};
