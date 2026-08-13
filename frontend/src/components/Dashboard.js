import React from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../services/authService";

export default function Dashboard() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Welcome{username ? `, ${username}` : ""}!</h1>
        <p>You're signed in. This is a protected page.</p>
        <button onClick={handleLogout}>Log out</button>
      </div>
    </div>
  );
}
