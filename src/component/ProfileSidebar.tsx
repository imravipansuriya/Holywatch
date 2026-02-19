"use client";

import { User, Heart, List, Download, Bell, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ProfileSidebar() {
  const pathname = usePathname();
  const menuItems = [
    { name: "User Info", icon: User, path: "/profile" },
    { name: "Watchlist", icon: Heart, path: "/profile/watchlist" },
    { name: "Playlist", icon: List, path: "/profile/playlist" },
    { name: "Downloads", icon: Download, path: "/profile/downloads" },
    { name: "Notifications", icon: Bell, path: "/profile/notifications" },
    { name: "Settings", icon: Settings, path: "/profile/settings" },
  ];

  return (
    <div className="w-64 bg-white shadow-md p-6">
      <div className="space-y-4">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;
          return (
            <Link key={index} href={item.path}>
              <div
                key={index}
                className={`flex items-center gap-3 p-3 rounded-lg transition-all cursor-pointer
                  ${
                    isActive
                      ? "bg-yellow-500 text-black"
                      : "hover:bg-gray-800 text-white"
                  }`}
              >
                <Icon size={18} className="text-yellow-500" />
                <span className="text-gray-700 font-medium">{item.name}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
