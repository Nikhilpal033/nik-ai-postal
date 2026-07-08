import { createContext, useContext, useState } from "react";

const getRoleFromToken = (token) => {
  if (!token) return "";

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role || "";
  } catch {
    return "";
  }
};

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    localStorage.getItem("token") || ""
  );
const [role, setRole] = useState(
  getRoleFromToken(localStorage.getItem("token"))
);
const login = (jwt) => {
  localStorage.setItem("token", jwt);
  setToken(jwt);
  setRole(getRoleFromToken(jwt));
};

const logout = () => {
  localStorage.removeItem("token");
  setToken("");
  setRole("");
};
  return (
    <AuthContext.Provider
     value={{
  token,
  role,
  login,
  logout,
  isAuthenticated: !!token,
}}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}