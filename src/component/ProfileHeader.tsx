"use client";

import Navbar from "./Navbar";
import { CheckCircle } from "lucide-react";

export default function ProfileHeader() {
  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <div className="relative w-20 h-20">
            <img
              src="https://i.pravatar.cc/150"
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover border-4 border-yellow-400"
            />

            {/* Verified Badge */}
            <div className="absolute bottom-0 right-0 rounded-full p-[3px]">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="11.5"
                  fill="#0E4FB1"
                  stroke="black"
                />
                <path
                  d="M16.0137 8.50195C16.1205 8.49033 16.2278 8.5217 16.3125 8.58789L16.3145 8.58887C16.3536 8.61919 16.3869 8.65703 16.4111 8.7002C16.4354 8.74337 16.4505 8.79159 16.4561 8.84082C16.4615 8.88991 16.4573 8.93992 16.4434 8.9873C16.4293 9.03472 16.4054 9.07895 16.374 9.11719L16.373 9.11816L11.582 15.0049C11.5458 15.0488 11.501 15.0847 11.4502 15.1104C11.3994 15.136 11.344 15.1512 11.2871 15.1543C11.2303 15.1574 11.1734 15.1489 11.1201 15.1289C11.0934 15.1189 11.0679 15.106 11.0439 15.0908L10.9775 15.0381L7.38379 11.5078L7.35059 11.4727C7.23307 11.3249 7.24276 11.1119 7.38379 10.9736C7.52954 10.8309 7.76151 10.8204 7.91895 10.9414L7.95508 10.9746H7.95605L10.8496 13.8047L11.2412 14.1865L11.5869 13.7627L15.7549 8.65137L15.8076 8.58594C15.8671 8.54025 15.938 8.51025 16.0137 8.50195Z"
                  fill="black"
                  stroke="black"
                />
              </svg>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-800 font-poppins">
              Sarah Johnson
            </h2>
            <p className="text-gray-500 font-poppins">@sarahj</p>
          </div>
        </div>

        <button className="px-4 text-xl py-2 text-black font-semibold rounded-lg shadow border-2 border-[rgba(230,170,33,1)]">
          Edit Profile
        </button>
      </div>
    </>
  );
}
