"use client";

import React, { useState } from "react";
import {
  Search,
  User,
  Bell,
  Camera,
  Mic,
  LogOut,
  Settings,
  Heart,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [profileDropdown, setProfileDropdown] = useState(false);

  const toggleProfileDropdown = () => {
    setProfileDropdown(!profileDropdown);
  };

  const handleDropdownClick = (action: any) => {
    console.log(action);
    setProfileDropdown(false);
  };

  return (
    <nav className="bg-[#00000070] w-full z-50 px-6 md:px-12 py-4">
      <div className="flex items-center justify-between container mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-white text-xl font-bold">Logo</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/" className="inline-block">
            <button className="bg-white border-2 border-amber-400 rounded-2xl text-black flex items-center gap-2 py-2 px-3 cursor-pointer">
              <Image
                className="h-5 w-5 "
                src="/images/home-icon.png"
                alt=""
                width={24}
                height={24}
              />{" "}
              Home
            </button>
          </Link>
          <form className="min-w-80 mx-auto">
            <div className="relative group">
              <input
                type="search"
                id="search"
                className="block w-full p-2 ps-6 text-md  text-gray-700 bg-white border border-gray-200 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-100 placeholder:text-gray-500"
                placeholder="Search ‘movies’"
                required
              />

              <div className="absolute inset-y-0 end-0 flex items-center pe-5 space-x-3">
                <button
                  type="button"
                  className="text-gray-500 hover:text-gray-800 transition-colors"
                >
                  <Mic />
                </button>

                <div className="h-6 border-s border-gray-300"></div>

                <button
                  type="button"
                  className="text-gray-500 hover:text-gray-800 transition-colors"
                >
                  <Camera />
                </button>
              </div>
            </div>
          </form>
          <div className="flex items-center gap-6">
            <button className="hidden md:block text-white hover:text-primary transition">
              <Image
                className="h-8 w-8 object-contain"
                src="/images/earth-icon.png"
                alt=""
                width={24}
                height={24}
              />
            </button>

            <div className="relative">
              <button
                onClick={toggleProfileDropdown}
                className="text-white hover:text-primary transition rounded-full border-2 border-amber-400"
              >
                <Image
                  className="h-8 w-8 object-contain"
                  src="/images/user-5.png"
                  alt=""
                  width={24}
                  height={24}
                />
              </button>

              {profileDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-[#1a1a1a] border border-white/10 rounded-lg shadow-lg py-2 z-50">
                  <div className="px-4 py-2 border-b border-white/10">
                    <p className="text-white text-sm font-semibold">
                      User Name
                    </p>
                    <p className="text-white/60 text-xs">user@example.com</p>
                  </div>

                  <button
                    onClick={() => handleDropdownClick("profile")}
                    className="w-full text-left px-4 py-2 text-white hover:bg-white/10 transition flex items-center gap-3"
                  >
                    <User size={16} />
                    <span>My Profile</span>
                  </button>

                  <button
                    onClick={() => handleDropdownClick("watchlist")}
                    className="w-full text-left px-4 py-2 text-white hover:bg-white/10 transition flex items-center gap-3"
                  >
                    <Heart size={16} />
                    <span>Watchlist</span>
                  </button>

                  <button
                    onClick={() => handleDropdownClick("settings")}
                    className="w-full text-left px-4 py-2 text-white hover:bg-white/10 transition flex items-center gap-3"
                  >
                    <Settings size={16} />
                    <span>Settings</span>
                  </button>

                  <div className="border-t border-white/10 mt-2 pt-2">
                    <button
                      onClick={() => handleDropdownClick("logout")}
                      className="w-full text-left px-4 py-2 text-red-400 hover:bg-red-500/10 transition flex items-center gap-3"
                    >
                      <LogOut size={16} />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button className=" text-white hover:text-primary transition">
              <Image
                className="h-8 w-8 object-contain"
                src="/images/profile-icon.png"
                alt=""
                width={24}
                height={24}
              />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
