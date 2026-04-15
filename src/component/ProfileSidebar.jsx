import React from "react";
const ProfileSidebar = () => {
  return (
    <div className="w-[280px]">
      <button className="w-full bg-[#238636] py-2 cursor-pointer rounded-md font-semibold hover:bg-green-600">
        Follow
      </button>

      <div className="mt-4 text-sm text-gray-300 space-y-2">
        <p>👥 200k followers · 0 following</p>
        <p>📍 Finland</p>
        <p className="text-blue-400 cursor-pointer">🔗 linuxfoundation.org</p>
      </div>
    </div>
  );
};

export default ProfileSidebar;
