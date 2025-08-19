import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./page/auth/Login";
import Reg from "./page/auth/reg";
import Home from "./page/public/Home";
import UserLayout from "./protectRoute/UserLayout";
import User from "./page/user/User";
import Background from "./compornent/Background";
import Nav from "./compornent/Nav";
import About from "./page/public/About";
import Addwords from "./page/user/Addwords";
import { Toaster } from "sonner";
function App() {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState({});

  useEffect(() => {
    check();
  }, [token]); // เช็กทุกครั้งที่ token เปลี่ยน

  async function check() {
    if (!token) {
      console.log("No token found, skipping check.");
      setUser({}); // ล้างข้อมูล user
      return;
    }

    try {
      let res = await fetch(`${apiUrl}check`, {
        method: "GET",
        headers: {
          authtoken: token,
        },
      });

      if (!res.ok) {
        console.error(`Token expired or invalid. Status: ${res.status}`);
        localStorage.removeItem("token"); // ลบ token
        setToken(null); // อัปเดต state
        setUser({}); // ล้างข้อมูล user

        return;
      }

      let data = await res.json();
      console.log("User data:", data);
      setUser(data);
    } catch (error) {
      console.error("Error in check function:", error);
      localStorage.removeItem("token");
      setToken(null);
      setUser({});
    }
  }

  function handleLogout() {
    localStorage.removeItem("token"); // ลบ token
    setToken(null); // อัปเดต state
    setUser({}); // ล้างข้อมูล user
  }

  return (
    <BrowserRouter>
      <Background />
      <Toaster position="bottom-right" richColors />
      <div className="relative z-12 font-ME">
        <Routes>
          <Route path="/user/*" element={<UserLayout user={user} />}>
            <Route path="dashboard" element={<User />} />
            <Route path="addWords" element={<Addwords />} />
            
          </Route>
          <Route
            path="/"
            element={
              <>
                <Nav user={user} />
                <Home />
              </>
            }
          />
          <Route
            path="/about"
            element={
              <>
                <Nav user={user} />
                <About />
              </>
            }
          />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Reg />} />
          <Route path="*" element={<div className="flex items-center justify-center w-full h-screen">
            <p className="text-center text-white text-8xl font-bold">404 not found !!</p>
            </div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
