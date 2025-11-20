import { createContext, useState, useEffect } from "react";

export const authContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });
};

const login = (userData) => {
  setUser(userData);
  localStorage.setItem("user", JSON.stringify(userData));
};

const logout = () => {
  setUser(null);
  localStorage.removeItem(`user`);
};

return (
  <AuthProvider.Provider value={{ user, login, logout }}>
    {children}
  </AuthProvider.Provider>
);
