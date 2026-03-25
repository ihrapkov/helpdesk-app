import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

// Функция для получения начального состояния авторизации
const getInitialAuth = () => {
  const storedAuth = localStorage.getItem("isAuthenticated");
  const storedUser = localStorage.getItem("user");
  if (storedAuth === "true" && storedUser) {
    return {
      isAuthenticated: true,
      user: JSON.parse(storedUser),
    };
  }
  return {
    isAuthenticated: false,
    user: null,
  };
};

export const AuthProvider = ({ children }) => {
  const initialState = getInitialAuth();
  const [isAuthenticated, setIsAuthenticated] = useState(initialState.isAuthenticated);
  const [user, setUser] = useState(initialState.user);

  const login = (username, password) => {
    // Проверка учетных данных
    if (username === "hrapkovia" && password === "cfvjdjkmyfz") {
      setIsAuthenticated(true);
      setUser({ username });
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("user", JSON.stringify({ username }));
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("user");
  };

  // Проверка сохранения сессии при загрузке
  const checkAuth = () => {
    const storedAuth = localStorage.getItem("isAuthenticated");
    const storedUser = localStorage.getItem("user");
    if (storedAuth === "true" && storedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(storedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth должен использоваться внутри AuthProvider");
  }
  return context;
};
