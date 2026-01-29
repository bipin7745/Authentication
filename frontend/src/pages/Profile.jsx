import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchUserProfile, logout } from "../store/authSlice";
import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaUser, FaEnvelope } from "react-icons/fa";
import { GrUserManager } from "react-icons/gr";
import "./profile.css";

export default function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo, profile, loading } = useSelector((state) => state.auth);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    if (!userInfo) {
      navigate("/login");
      return;
    }

    const loadProfile = async () => {
      await dispatch(fetchUserProfile());
      setCheckingAuth(false);
    };

    loadProfile();
  }, [dispatch, navigate, userInfo]);

  if (checkingAuth || loading) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h2 className="auth-title">Loading...</h2>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h2 className="auth-title">No profile found</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="profile-title">Profile Page</h2>
        {/* Avatar */}
        <div className="profile-avatar">
          <FaUserCircle size={90} />
        </div>

    
        {/* Role */}
        <div className="input-group">
          <FaUser className="input-icon" />
          <input type="text" value={profile.name} disabled />
        </div>

        {/* Email */}
        <div className="input-group">
          <FaEnvelope className="input-icon" />
          <input type="text" value={profile.email} disabled />
        </div>  
       
        <div className="input-group">
          <GrUserManager className="input-icon" />
          <input type="text" value={profile.role} disabled />
        </div>
    
       

        {/* Logout */}
        {/* <button
          className="auth-btn logout-btn"
          onClick={() => {
            dispatch(logout());
            navigate("/login");
          }}
        >
          Logout
        </button> */}
      </div>
    </div>
  );
}
