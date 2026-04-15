import React from "react";
const ProfileHeader = () => {
  return (
    <div className="flex items-center gap-6 border-b border-gray-800 pb-6">
      <img
        src="https://avatars.githubusercontent.com/u/1024025?v=4"
        className="w-24 h-24 rounded-full border border-gray-700"
      />

      <div>
        <h2 className="text-2xl font-bold">Linus Torvalds</h2>
        <p className="text-gray-400">@torvalds</p>
        <p className="text-sm mt-2 text-gray-300">Creator of Linux and Git</p>
      </div>
    </div>
  );
};

export default ProfileHeader;
