import React, { useState, useEffect, useRef } from "react";
import { IoCameraOutline } from "react-icons/io5";
import { BsSearch, BsThreeDotsVertical } from "react-icons/bs";
import { Link } from "react-router-dom";
import Body from "./Body";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null); // reference for dropdown

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="w-full max-w-md mx-auto bg-[#f5fdf6] shadow-sm sticky top-0 z-50">
      {/* ✅ Top Bar */}
      <div className="flex justify-between items-center px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 shadow-md">
        <span className="text-white text-lg font-semibold tracking-wide">WhatsApp</span>

        <div className="flex items-center space-x-4">
          {/* Camera Icon */}
          <Link className="text-white hover:text-gray-100 transition">
            <IoCameraOutline size={22} />
          </Link>

          {/* 3 Dots Menu */}
          <div className="relative inline-block text-left" ref={menuRef}>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-full hover:bg-green-700/30 transition"
            >
              <BsThreeDotsVertical size={20} className="text-white" />
            </button>

            {/* Dropdown */}
            {open && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 shadow-xl rounded-md z-50">
                <ul className="py-2 text-sm text-gray-800">
                  {[
                    "New Group",
                    "New Community",
                    "Broadcast List",
                    "Linked Devices",
                    "Starred",
                    "Read All",
                    "Settings",
                  ].map((item) => (
                    <li key={item}>
                      <Link
                        className="block px-4 py-2 hover:bg-green-50 hover:text-green-600 transition"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ✅ Search Bar */}
      <div className="bg-white px-4 py-3 border-b border-gray-100">
        <div className="flex items-center space-x-3 bg-gray-100 rounded-2xl px-3 py-2 focus-within:ring-2 focus-within:ring-green-400">
          <BsSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Ask Meta AI or Search"
            className="flex-1 bg-transparent focus:outline-none text-sm text-gray-700"
          />
        </div>
      </div>

      {/* ✅ Filter Tabs */}
      <div className="px-4 mt-3 overflow-x-auto">
        <ul className="flex space-x-2">
          {["All", "Unread", "Favourite", "Groups", "Communication", "+"].map(
            (tab, i) => (
              <li
                key={i}
                className={`border border-green-200 px-3 py-1 rounded-2xl cursor-pointer transition ${
                  tab === "All"
                    ? "bg-green-100 text-green-700 font-medium"
                    : "hover:bg-green-50 hover:text-green-600 text-gray-700"
                }`}
              >
                <Link>{tab}</Link>
              </li>
            )
          )}
        </ul>
      </div>

      {/* Optional Body */}
      {/* <Body /> */}
    </div>
  );
};

export default Navbar;
