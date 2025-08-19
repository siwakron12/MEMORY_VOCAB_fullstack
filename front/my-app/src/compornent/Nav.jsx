import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
export default function Nav({ user }) {
  const token = localStorage.getItem("token");
  const naVi = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    naVi("/");
  }

  const userName = user?.user || "Guest";

  return (
    <div className="text-white relative">
      <div className="mx-auto p-2 w-full lg:w-5/6">
        <nav className="p-4 lg:p-12">
          <ul className="sm:flex w-full justify-between text-2xl md:text-3xl font-ME items-center">
            <Link to="/">
              <p className="font-bold text-center">MEMORY VOCAB</p>
            </Link>
            <Accordion type="single" collapsible className="block sm:hidden">
              <AccordionItem value="item-1">
                <AccordionTrigger className="flex justify-center w-full "></AccordionTrigger>
                <AccordionContent>
                  {token ? (
                    <>
                      <div className="flex flex-col space-y-4  items-center justify-center  text-base md:text-xl">
                        <Link to="/user/dashboard">Dashboard</Link>
                        <p>
                          <span className="font-extrabold shadow-2xl flex items-center ">
                            <p>|</p>
                            {userName}
                            <p>|</p>
                          </span>
                        </p>
                        <button
                          onClick={logout}
                          className="text-white bg-red-600 w-fit p-2 h-12 rounded-lg"
                        >
                          Logout
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex flex-col space-y-4  items-center justify-center  text-base md:text-xl">
                        <Link to="/user/dashboard">Dashboard</Link>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                       
                      </div>
                    </>
                  )}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <div className="h-0 overflow-hidden  sm:h-50  sm:overflow-visible flex space-x-4 lg:space-x-8 text-xl justify-center mt-4 sm:mt-0 items-center">
              <Link to="/about">
                <p>About</p>
              </Link>
              {!token ? (
                <>
                  <Link to="/register">
                    <p>Register</p>
                  </Link>
                  <Link to="/login">
                    <p>Login</p>
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/user/dashboard">Dashboard</Link>
                  <p>
                    <span className=" shadow-2xl flex items-center ">
                      <p className="mr-2 font-ME">welcome</p>
                      <p className="font-extrabold">|</p>
                      <span className="font-extrabold">{userName}</span>
                      <p className="font-extrabold">|</p>
                    </span>
                  </p>
                  <button
                    onClick={logout}
                    className="text-white bg-red-600 w-fit p-2 h-12 rounded-lg"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </ul>
        </nav>
      </div>
    </div>
  );
}
