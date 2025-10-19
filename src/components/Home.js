import React from "react";
import { useAuth } from "../context/AuthContext";
import LogoutButton from "./LogoutButton";

export default function Home() {
  const { currentUser } = useAuth();

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Welcome, {currentUser?.email} 🎉</h2>
      <LogoutButton />
    </div>
  );
}
