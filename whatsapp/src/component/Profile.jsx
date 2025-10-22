import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Phone,
  Share,
  User2,
  MoreVertical,
  ShieldCheck,
} from "lucide-react";

const Profile = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const item = location.state?.item || {
    name: "Unknown User",
    image: "",
    status: "Online",
    number: "Not Available",
  };

  return (
    <div className="w-full max-w-sm mx-auto h-screen flex flex-col bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden relative">
      {/* 🔝 Header */}
      <div className="flex items-center justify-between px-4 py-2 shadow bg-gradient-to-r from-green-500 to-green-600 text-white sticky top-0 z-50 relative">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-green-700/30 rounded-full transition"
          >
            <ArrowLeft size={20} />
          </button>

          {item?.image && item.image.startsWith("http") ? (
            <img
              src={item.image}
              alt={item.name}
              className="w-[40px] h-[40px] rounded-full object-cover border border-white"
            />
          ) : (
            <div className="w-[40px] h-[40px] rounded-full bg-green-200 flex items-center justify-center">
              <User2 className="w-5 h-5 text-green-800" />
            </div>
          )}

          <div>
            <p className="font-medium text-white">{item.name}</p>
            <p className="text-xs text-green-100">{item.status}</p>
          </div>
        </div>

        {/* 3-dot Menu */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-full hover:bg-green-700/30 transition"
          >
            <MoreVertical size={20} />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50 text-gray-700 text-sm">
              <Link
                to="#"
                className="block px-4 py-2 hover:bg-green-50 flex items-center space-x-2"
              >
                <span>✏️</span>
                <span>Edit</span>
              </Link>
              <Link
                to="#"
                className="px-4 py-2 hover:bg-green-50 flex items-center space-x-2"
              >
                <ShieldCheck size={15} className="text-green-600" />
                <span>Verify Security Code</span>
              </Link>
              <Link
                to="#"
                className="px-4 py-2 hover:bg-green-50 flex items-center space-x-2"
              >
                <Share size={15} className="text-green-600" />
                <span>Share</span>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* 🌄 Profile Section (background image — same height) */}
      <div
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "180px",
        }}
        className="flex items-center justify-center relative"
      >
        <div className="absolute bottom-[-30px] flex flex-col items-center">
          {item?.image && item.image.startsWith("http") ? (
            <img
              src={item.image}
              alt={item.name}
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
              className="w-[80px] h-[80px] rounded-full object-cover border-4 border-white shadow-md"
            />
          ) : (
            <div className="w-[80px] h-[80px] rounded-full bg-gray-200 flex items-center justify-center border-4 border-white shadow-md">
              <User2 className="w-6 h-6 text-gray-500" />
            </div>
          )}
        </div>
      </div>

      {/* 🧍‍♂️ User Info */}
      <div className="mt-14 text-center px-4">
        <p className="font-semibold text-gray-800 text-lg">{item.name}</p>
        <p className="text-sm text-gray-500 mt-1">{item.number}</p>
        <p className="text-sm text-gray-500 mt-1">{item.status}</p>
      </div>

      {/* 📋 Action Buttons */}
      <div className="flex justify-around p-4 mt-6">
        <button className="border border-gray-300 rounded-lg px-10 flex flex-col items-center py-2 hover:bg-green-50 transition">
          <Phone size={18} className="text-green-600" />
          <span className="text-[11px] mt-1 text-gray-600">Call</span>
        </button>
        <button className="border border-gray-300 rounded-lg px-10 flex flex-col items-center py-2 hover:bg-green-50 transition">
          <Share size={18} className="text-green-600" />
          <span className="text-[11px] mt-1 text-gray-600">Share</span>
        </button>
      </div>
    </div>
  );
};

export default Profile;
