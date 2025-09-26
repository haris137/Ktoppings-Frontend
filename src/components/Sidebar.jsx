import React from "react";
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { X } from "lucide-react";
import { useCart } from "../Context/context";

export default function Sidebar(params) {
  const { toggleSidebar, openSidebar } = useCart();

  const linkStyle = "px-3 py-1 rounded-lg inline-block ";
  const activeStyle = "bg-white text-black text-2xl font-semibold";

  return (
    <>
      <div
        className={`fixed top-0 left-0 w-[75%] h-full bg-[#610002] shadow-lg z-50 transform transition-transform duration-200 ease-in-out
         lg:hidden  text-teal-50  ${
          openSidebar ? 'translate-x-0' : '-translate-x-full'
        } `}
      >
        <div className="px-2 py-5 ">
          <button onClick={toggleSidebar}>
            <X size={30} />
          </button>

          <div className=" text-white flex flex-col inlin gap-4 py-10 text-xl p-1 lg:hidden ">
            <NavLink
              to="/"
              onClick={toggleSidebar}
              className={({ isActive }) =>
                `${linkStyle} ${isActive ? activeStyle : ""}`
              }
            >
              <span>Home</span>
            </NavLink>
            <NavLink
              to="/shop"
              onClick={toggleSidebar}
              className={({ isActive }) =>
                `${linkStyle} ${isActive ? activeStyle : ""}`
              }
            >
              Shop
            </NavLink>
            <NavLink
              to="/about"
              onClick={toggleSidebar}
              className={({ isActive }) =>
                `${linkStyle} ${isActive ? activeStyle : ""}`
              }
            >
              About Us
            </NavLink>
            <NavLink
              to="/contact"
              onClick={toggleSidebar}
              className={({ isActive }) =>
                `${linkStyle} ${isActive ? activeStyle : ""}`
              }
            >
              Contact Us
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
}
