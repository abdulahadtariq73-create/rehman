import React from "react";
import Navbar from "./Navbar";
import Body from "./Body";

const Home = () => {
  return (
    // ✅ Mobile WhatsApp Layout Container
    <div className="w-full max-w-sm mx-auto h-screen flex flex-col bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden">
      
      {/* ✅ Fixed Navbar (top) */}
      <div className="flex-shrink-0">
        <Navbar />
      </div>

      {/* ✅ Scrollable Body (chats list or content) */}
      <div className="flex-1 overflow-y-auto">
        <Body />
      </div>
    </div>
  );
};

export default Home;
