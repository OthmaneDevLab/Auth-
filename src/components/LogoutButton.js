import React from "react";
import { useAuth } from "../context/AuthContext";

export default function LogoutButton() {
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      alert("You have been logged out!");
    } catch (error) {
      console.error(error.message);
    }
  };

  return <button onClick={handleLogout}>Logout</button>;
}
