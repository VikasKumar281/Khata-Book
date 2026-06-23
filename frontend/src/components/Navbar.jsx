import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/jcb-profit", label: "JCB Profit" },
  { to: "/jcb-investment", label: "JCB Investment" },
  { to: "/labour-investment", label: "Labour Investment" },
  { to: "/work-timing", label: "Work Timing" },
  { to: "/money-lent", label: "Money Lent" },
  { to: "/money-borrowed", label: "Money Borrowed" },
  { to: "/history", label: "History" },
];

export default function Navbar() {
  const { username, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        🚜 Khata Book
      </div>

      <div className="navbar-links">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              "nav-link" +
              (isActive ? " active" : "")
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>

      <div className="navbar-user">
        <span>👋 {username}</span>

        <button
          className="btn-logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

