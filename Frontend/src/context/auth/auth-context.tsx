import { createContext } from "react";

export interface User {
  _id: string;
  email: string;
  token: string;
}

export interface AuthContextType {
  auth: User | null;
  login: (user: User) => void;
  logout: () => void;
  getCurrentUser: () => User | null;
}

// Create the context
export const AuthContext = createContext<AuthContextType | undefined>(undefined);
