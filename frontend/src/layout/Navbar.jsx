import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/authSlice";
import { CgProfile } from "react-icons/cg";
import { TbLogout2 } from "react-icons/tb";

const UserNavbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { userInfo } = useSelector((state) => state.auth);
  const [isOpen, setIsOpen] = useState(false);

  const role = userInfo?.role;
  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
    setIsOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm fixed-top">
      <div className="container">
        {/* BRAND */}
        <Link className="navbar-brand fw-bold text-primary" to="/">
          MyApp
        </Link>

        <button
          className="navbar-toggler"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto align-items-center">

            {/* ===== GUEST ===== */}
            {!userInfo && (
              <>
                <li className="nav-item me-3">
                  <Link
                    to="/"
                    className={`nav-link ${isActive("/") ? "active" : ""}`}
                  >
                    Home
                  </Link>
                </li>
                <li className="nav-item me-3">
                  <Link to="/login" className="nav-link">
                    Login
                  </Link>
                </li>
                <li className="nav-item me-3">
                  <Link to="/register" className="nav-link">
                    Register
                  </Link>
                </li>
              </>
            )}

            {/* ===== USER (NO TEXT USER) ===== */}
            {userInfo && role === "user" && (
              <li className="nav-item me-3">
                <Link to="/" className="nav-link">
                  Home
                </Link>
              </li>
            )}

            {/* ===== ADMIN (SHOW ADMIN TEXT) ===== */}
            {userInfo && role === "admin" && (
              <>
              
              
                <li className="nav-item me-3">
                  <Link to="admin/dashboard" className="nav-link">
                    Dashboard
                  </Link>
                </li>
              </>
            )}

            {/* ===== COMMON (PROFILE + LOGOUT) ===== */}
            {userInfo && (
              <>
                <li className="nav-item me-3">
                  <Link
                    to="/profile"
                    className="btn btn-outline-primary d-flex align-items-center"
                  >
                    <CgProfile size={20} className="me-1" />
                    {userInfo.name}
                  </Link>
                </li>

                <li className="nav-item">
                  <button
                    className="btn btn-danger d-flex align-items-center"
                    onClick={handleLogout}
                  >
                    <TbLogout2 size={20} className="me-1" />
                    Logout
                  </button>
                </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default UserNavbar;
