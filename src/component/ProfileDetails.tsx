"use client";

export default function ProfileDetails() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm space-y-8">
      {/* Account Information */}
      <div>
        <h3 className="text-xl font-semibold mb-4 text-gray-800">
          Account Information
        </h3>

        <div className="grid grid-cols-2 gap-6">
          <div className="flex items-center gap-6">
            <p className="text-xl text-black font-medium font-poppins">Email</p>
            <p className="text-lg text-black font-normal font-poppins">
              sarahj@gmail.com
            </p>
          </div>

          <div className="flex items-center gap-6">
            <p className="text-xl text-black font-medium font-poppins">Plan</p>
            <p className="text-lg text-black font-normal font-poppins">Free</p>
          </div>

          <div className="flex items-center gap-6">
            <p className="text-xl text-black font-medium font-poppins">Phone</p>
            <p className="text-lg text-black font-normal font-poppins">
              2843852333
            </p>
          </div>

          <div className="flex items-center gap-6">
            <p className="text-xl text-black font-medium font-poppins">
              Status
            </p>
            <div className="flex items-center gap-2">
                  <svg
                  width="20"
                  height="20"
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
              <p className="text-lg text-black font-normal text-black font-poppins">
              
                Verified
              </p>
            </div>
          </div>
        </div>

        {/* Dropdowns */}
        <div className="mt-6 flex gap-4">
          <select className="px-4 py-2 border rounded-lg w-40 bg-[rgba(121,121,121,1)] text-xl">
            <option>Language</option>
            <option>English</option>
            <option>Hindi</option>
          </select>

          <select className="px-4 py-2 border rounded-lg w-40 bg-[rgba(121,121,121,1)] text-xl">
            <option>Country</option>
            <option>India</option>
            <option>USA</option>
          </select>
        </div>
      </div>

      {/* Security */}
      <div>
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Security</h3>

        <div className="space-y-3">
          <button className="text-lg block text-left rounded-lg hover:bg-gray-200 text-black">
            Change Password
          </button>

          <button className="text-lg block text-left rounded-lg hover:bg-gray-200 text-black">
            Manage Devices
          </button>
        </div>
      </div>

      {/* Accounts */}
      <div>
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Accounts</h3>

        <div className="flex items-center gap-4 p-3 rounded-lg w-fit">
          {/* Profile Image Wrapper */}
          <div className="relative w-12 h-12">
            <img
              src="https://i.pravatar.cc/40"
              className="w-12 h-12 rounded-full object-cover border-2 border-[rgba(230,170,33,1)]"
              alt=""
            />

            {/* Verified Badge */}
            <div className="absolute -bottom-1 -right-1 rounded-full p-[2px]">
              <svg
                width="20"
                height="20"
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
            <p className="font-medium text-xl text-black">Sarah Johnson</p>
            <p className="text-sm text-black">@sarahj</p>
          </div>

          <span className="ml-4 px-2 py-1 text-xs bg-green-200 text-green-800 rounded-full">
            You
          </span>
        </div>
      </div>
    </div>
  );
}
