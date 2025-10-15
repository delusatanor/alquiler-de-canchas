import React, { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const login = (email, password) => {
    // Simulación de login (se reemplazará con backend más adelante)
    if (email && password) {
      const fakeUser = { name: "Maicol", email, role: "user" };
      setUser(fakeUser);
      navigate("/dashboard");
    } else {
      alert("Credenciales inválidas");
    }
  };

  const logout = () => {
    setUser(null);
    navigate("/");
  };

  const register = (name, email, password) => {
    const newUser = { name, email, role: "user" };
    setUser(newUser);
    navigate("/dashboard");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

// 🔹 ESTA LÍNEA ES LA CLAVE 🔹
export const useAuth = () => useContext(AuthContext);
