import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { format, isToday, isYesterday, differenceInDays } from "date-fns";
import axios from "axios";
import { User2 } from "lucide-react";

const Body = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("https://68b91dd7b7154050432a0863.mockapi.io/Data")
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.log("Error fetching data:", error);
      });
  }, []);

  // ✅ WhatsApp-like Time Formatting
  const formatMessageTime = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp * 1000);
    if (isNaN(date.getTime())) return "";

    if (isToday(date)) {
      return format(date, "hh:mm a");
    } else if (isYesterday(date)) {
      return "Yesterday";
    } else if (differenceInDays(new Date(), date) < 7) {
      return format(date, "EEEE");
    } else {
      return format(date, "dd/MM/yyyy");
    }
  };

  return (
    <div className="px-4 mt-4 space-y-3 bg-[#f5fdf6] min-h-screen pb-4">
      {data.map((item) => (
        <Link
          key={item.id}
          to={`/chat/${item.id}`}
          state={{
            item: {
              ...item,
              number: item.number || "+92 300 1234567",
            },
          }}
          className="flex justify-between items-center space-x-3 bg-white hover:bg-green-50 border border-green-100 p-3 rounded-xl shadow-sm transition-all duration-200"
        >
          {/* ✅ Left side: Profile + Name + Last Message */}
          <div className="flex space-x-3 items-center">
            {item.image && item.image.startsWith("http") ? (
              <img
                src={item.image}
                alt={item.name}
                className="w-[48px] h-[48px] rounded-full object-cover border border-green-200"
              />
            ) : (
              <User2 className="w-[48px] h-[48px] text-green-500 bg-green-100 rounded-full p-2" />
            )}

            <div>
              <div className="font-semibold text-gray-800">{item.name || "Unknown"}</div>
              <div className="text-xs text-gray-500">
                {item.lastMessage || "No messages yet"}
              </div>
            </div>
          </div>

          {/* ✅ Right side: Time of last message */}
          <div>
            <span className="text-xs text-gray-400 font-medium">
              {formatMessageTime(item.lastseen)}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Body;
