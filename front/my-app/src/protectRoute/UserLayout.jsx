import React, { useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import Nav from "../compornent/Nav";

export default function UserLayout({ user }) {
  const navigate = useNavigate();
  let token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login"); 
    }
  }, [token, navigate]);

  if (!token) {
    return null; 
  }

  return (
    <>
      <Nav user={user} />
      <Outlet /> 
    </>
  );
}
