import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useSearch } from "../../context/SearchContext";
import "./navbar.css";

function NavbarIcon() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { user, logout } = useAuth();
  const { openSearch } = useSearch();
  const navigate = useNavigate();

  const toggleDropdown = (e) => {
    e.preventDefault();
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
    setIsOpen(false);
  };

  const handleSearchClick = (e) => {
    e.preventDefault();
    openSearch();
  };

  // Закрытие dropdown при клике вне его области
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="navbar-icon-wrapper" ref={dropdownRef}>
      <ul className="navbar-icon">
        <li>
          <a href="#0" onClick={handleSearchClick}>
            <i className="fa-solid fa-magnifying-glass"></i>
          </a>
        </li>
        <li>
          <a href="/new-task.html">
            <i className="fa-regular fa-file"></i>
          </a>
        </li>
        <li>
          <a href="#0">
            <i className="fa-regular fa-rectangle-list"></i>
          </a>
        </li>
        <li>
          <a href="#0">
            <i className="fa-solid fa-gear"></i>
          </a>
        </li>
        <li className="user-dropdown">
          <a href="#0" onClick={toggleDropdown} className="user-icon-link">
            <i className="fa-regular fa-circle-user"></i>
          </a>
          {isOpen && (
            <div className="user-dropdown-menu">
              <div className="user-dropdown-header">
                <i className="fa-regular fa-circle-user"></i>
                <div className="user-info">
                  <div className="user-name">{user?.username || "Пользователь"}</div>
                  <div className="user-status">On-Line</div>
                </div>
              </div>
              <div className="user-dropdown-divider"></div>
              <button className="logout-btn" onClick={handleLogout}>
                <i className="fa-solid fa-arrow-right-from-bracket"></i>
                Выйти
              </button>
            </div>
          )}
        </li>
      </ul>
    </div>
  );
}

export default NavbarIcon;
