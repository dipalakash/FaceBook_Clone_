// "use client";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";
import { useState } from "react";
import axios from "axios";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const formatProfilePicture = (picturePath) => {
    if (!picturePath) return "/placeholder.svg?height=40&width=40";
    return picturePath.startsWith("http")
      ? picturePath
      : `http://localhost:5000${picturePath}`;
  };

  // 🔍 Search users
  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim().length === 0) {
      setResults([]);
      return;
    }

    try {
      const res = await axios.get(`http://localhost:5000/api/users/search?q=${value}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setResults(res.data);
    } catch (err) {
      console.error("Search error:", err);
    }
  };

  const handleUserClick = (id) => {
    setQuery("");
    setResults([]);
    navigate(`/userprofile/${id}`);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* 🔵 Left: Logo */}
        <Link to="/" className="navbar-logo">
          Facebook Clone
        </Link>

        {/* 🔍 Middle: Search box */}
        {user && (
          <div className="search-box" style={{ position: "relative" }}>
            <input
              type="text"
              value={query}
              onChange={handleSearch}
              placeholder="Search users..."
              className="search-input"
            />

            {results.length > 0 && (
              <ul className="search-dropdown">
                {results.map((u) => (
                  <li
                    key={u._id}
                    className="search-item"
                    onClick={() => handleUserClick(u._id)}
                  >
                    <img
                      src={formatProfilePicture(u.profilePicture)}
                      alt={u.firstName}
                      className="search-avatar"
                    />
                    <span>{u.firstName} {u.lastName}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* 🟢 Right: Profile + Logout */}
        {user ? (
          <div className="navbar-right">
            <div className="user-info">
              <img
                src={formatProfilePicture(user.profilePicture)}
                alt={user.firstName}
                className="user-avatar"
                onClick={() => navigate(`/userprofile/${user._id}`)}
              />
              <span className="user-name">{user.firstName}</span>
            </div>

            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        ) : (
          <div className="navbar-right">
            <Link to="/login" className="nav-link">
              Login
            </Link>
            <Link to="/register" className="nav-link">
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
