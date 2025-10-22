import React, { useState } from "react";
import { useLocation, useNavigate, Outlet, useMatch } from "react-router-dom";
import { ArrowLeft, Phone, Video, MoreVertical, User2 } from "lucide-react";

const Chat = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const matchProfile = useMatch("/chat/:id/profile");

  const [menuOpen, setMenuOpen] = useState(false);
  const [moreMenu, setMoreMenu] = useState(false);

  const item = location.state?.item || {
    id: null,
    name: "Unknown User",
    image: "",
    status: "Online",
    number: "+92 300 0000000",
  };

  const handleProfileClick = () => {
    if (item?.id) navigate(`/chat/${item.id}/profile`, { state: { item } });
  };

  // 🟢 Close menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => {
      if (menuOpen) {
        setMenuOpen(false);
        setMoreMenu(false);
      }
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, [menuOpen]);

  return (
    <div className="w-full max-w-sm mx-auto h-screen flex flex-col bg-[#f5fdf6] border border-gray-200 rounded-lg shadow-md overflow-hidden relative">
      {/* ✅ Top Bar */}
      <div className="flex items-center justify-between px-4 py-2 shadow bg-gradient-to-r from-green-500 to-green-600 sticky top-0 z-50 text-white">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate("/")}
            className="p-2 hover:bg-green-700/30 rounded-full transition"
          >
            <ArrowLeft size={20} />
          </button>

          {/* ✅ User Image */}
          {item?.image && item.image.startsWith("http") ? (
            <img
              src={item.image}
              alt={item.name}
              onClick={handleProfileClick}
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
              className="w-[40px] h-[40px] rounded-full object-cover cursor-pointer border border-white"
            />
          ) : (
            <div
              onClick={handleProfileClick}
              className="w-[40px] h-[40px] rounded-full bg-green-200 flex items-center justify-center cursor-pointer"
            >
              <User2 className="w-5 h-5 text-green-800" />
            </div>
          )}

          {/* ✅ User Info */}
          <div onClick={handleProfileClick} className="cursor-pointer">
            <p className="font-medium text-white">{item.name}</p>
            <p className="text-xs text-green-100">{item.status}</p>
          </div>
        </div>

        {/* ✅ Right Side Icons */}
        <div className="flex items-center space-x-2 relative">
          <button className="p-2 rounded-full hover:bg-green-700/30 transition">
            <Phone size={20} />
          </button>
          <button className="p-2 rounded-full hover:bg-green-700/30 transition">
            <Video size={20} />
          </button>

          {/* ✅ 3 Dots Menu */}
          <div
            className="relative"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(!menuOpen);
              setMoreMenu(false);
            }}
          >
            <button className="p-2 rounded-full hover:bg-green-700/30 transition">
              <MoreVertical size={20} />
            </button>

            {/* ✅ Main Menu */}
            {menuOpen && !moreMenu && (
              <div className="absolute right-0 mt-2 w-44 bg-white text-gray-700 shadow-lg rounded-md text-sm z-50">
                <ul>
                  <li
                    onClick={handleProfileClick}
                    className="px-4 py-2 hover:bg-green-50 cursor-pointer"
                  >
                    View contact
                  </li>
                  <li className="px-4 py-2 hover:bg-green-50 cursor-pointer">
                    Search
                  </li>
                  <li className="px-4 py-2 hover:bg-green-50 cursor-pointer">
                    Media, Links and Docs
                  </li>
                  <li className="px-4 py-2 hover:bg-green-50 cursor-pointer">
                    Mute notifications
                  </li>
                  <li className="px-4 py-2 hover:bg-green-50 cursor-pointer">
                    Disappearing messages
                  </li>
                  <li
                    onClick={(e) => {
                      e.stopPropagation();
                      setMoreMenu(true);
                    }}
                    className="px-4 py-2 hover:bg-green-50 cursor-pointer"
                  >
                    More
                  </li>
                </ul>
              </div>
            )}

            {/* ✅ More Menu */}
            {menuOpen && moreMenu && (
              <div className="absolute right-0 mt-2 w-44 bg-white text-gray-700 shadow-lg rounded-md text-sm z-50">
                <ul>
                  <li className="px-4 py-2 hover:bg-green-50 cursor-pointer">Report</li>
                  <li className="px-4 py-2 hover:bg-green-50 cursor-pointer">Block</li>
                  <li className="px-4 py-2 hover:bg-green-50 cursor-pointer">Clear chat</li>
                  <li className="px-4 py-2 hover:bg-green-50 cursor-pointer">Export chat</li>
                  <li className="px-4 py-2 hover:bg-green-50 cursor-pointer">Add shortcut</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ✅ Chat Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#e7f8e7]">
        <div className="bg-green-100 text-gray-800 p-2 rounded-lg w-fit max-w-[75%] shadow-sm">
          Hello 👋
        </div>
        <div className="bg-white border border-green-100 p-2 rounded-lg w-fit ml-auto shadow-sm text-gray-800 max-w-[75%]">
          Hi 😄
        </div>
      </div>

      {/* ✅ Input Box */}
      <div className="flex items-center p-3 border-t bg-white">
        <input
          type="text"
          placeholder="Type a message"
          className="flex-1 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-green-400"
        />
        <button className="ml-2 text-green-600 font-semibold hover:text-green-700 transition">
          Send
        </button>
      </div>

      {/* ✅ Profile Overlay */}
      {matchProfile && (
        <div className="absolute inset-0 bg-white z-50">
          <Outlet />
        </div>
      )}
    </div>
  );
};

export default Chat;
