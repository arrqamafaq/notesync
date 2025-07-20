import { createContext } from "react";

export interface Auth {
  token: string;
  user: {
    id: string;
    email: string;
  };
}

export interface AuthContextType {
  auth: Auth | null;
  login: (user: Auth) => void;
  logout: () => void;
  getCurrentUser: () => Auth["user"] | null;
  getToken: () => string | null;
}

// Create the context
export const AuthContext = createContext<AuthContextType | undefined>(undefined);
