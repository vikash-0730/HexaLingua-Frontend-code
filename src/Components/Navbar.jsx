import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiSettings, FiSun, FiMoon } from "react-icons/fi";
import "./Navbar.css";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <nav className={`navbar ${darkMode ? "dark" : "light"}`}>
      <div className="right_nav">
        <Link className="login" to="/login">
          Login
        </Link>

        
        <button className="theme_toggle" onClick={toggleTheme}>
          {darkMode ? <FiSun size={28} /> : <FiMoon size={28} />}
        </button>

        <Link className="settings" to="/settings">
          <FiSettings size={20} />
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
