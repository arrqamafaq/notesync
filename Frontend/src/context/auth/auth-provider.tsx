import { useState, useEffect } from "react";
import { AuthContext, type User } from "./auth-context";

interface AuthProviderProps {
  children: React.ReactNode;
}

// Create the provider component
export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [auth, setAuth] = useState<User | null>(() => {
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

  const login = (data: User) => {
    setAuth(data);
  };

  const logout = () => {
    setAuth(null);
  };

  const getCurrentUser = () => {
    return auth;
  };

  return <AuthContext.Provider value={{ auth, login, logout, getCurrentUser }}>{children}</AuthContext.Provider>;
};
