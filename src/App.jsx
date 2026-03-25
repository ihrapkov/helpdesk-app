import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { SearchProvider } from "./context/SearchContext";
import { TaskProvider } from "./context/TaskContext";
import { FilterProvider } from "./context/FilterContext";
import "./main.css";
import Logo from "./components/Logo";
import Navbar from "./components/Navbar/Navbar";
import Spicialist from "./components/Specialist/Specialist";
import TaskSort from "./components/TaskSort/TaskSort";
import HomePage from "./components/Page/Home/HomePage";
import LoginPage from "./components/LoginPage/LoginPage";
import PrivateRoute from "./components/PrivateRoute/PrivateRoute";
import SearchPanel from "./components/SearchPanel/SearchPanel";
import TaskPage from "./components/TaskPage/TaskPage";

// Layout для основных страниц
function MainLayout() {
  const { checkAuth, isAuthenticated } = useAuth();

  useEffect(() => {
    checkAuth();
  }, []);

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <div className="container">
      <header className="header">
        <Logo />
        <Navbar />
      </header>
      <main>
        <div className="sidebar">
          <Spicialist />
          <TaskSort />
        </div>
        <section>
          <Outlet />
        </section>
      </main>
      <SearchPanel />
    </div>
  );
}

// Layout для страницы заявки
function TaskPageLayout() {
  const { checkAuth, isAuthenticated } = useAuth();

  useEffect(() => {
    checkAuth();
  }, []);

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <div className="container">
      <header className="header">
        <Logo />
        <Navbar />
      </header>
      <main>
        <section style={{ width: "100%" }}>
          <Outlet />
        </section>
      </main>
      <SearchPanel />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SearchProvider>
          <TaskProvider>
            <FilterProvider>
              <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/" element={<PrivateRoute><MainLayout /></PrivateRoute>}>
                  <Route index element={<HomePage />} />
                </Route>
                <Route path="/task/:taskNumber" element={<PrivateRoute><TaskPageLayout /></PrivateRoute>}>
                  <Route index element={<TaskPage />} />
                </Route>
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </FilterProvider>
          </TaskProvider>
        </SearchProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
