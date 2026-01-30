import React from "react";
import { Search, Bell, ChevronDown } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const Navbar = ({ avatarUrl }) => {
  return (
    <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors"
            size={18}
          />
          <input
            type="text"
            placeholder="Search for services, bookings, or documents..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all text-slate-600"
          />
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
          <Bell size={22} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="h-8 w-[1px] bg-slate-200"></div>

        <button className="flex items-center space-x-3 group">
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold text-slate-700 leading-tight">
              Ganesh Bachate
            </p>
            <p className="text-xs text-slate-400">
              Student ID: 88294
            </p>
          </div>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm group-hover:border-blue-100 transition-all">
            <ImageWithFallback
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <ChevronDown
            size={16}
            className="text-slate-400 group-hover:text-slate-600 transition-colors"
          />
        </button>
      </div>
    </header>
  );
};

export default Navbar;