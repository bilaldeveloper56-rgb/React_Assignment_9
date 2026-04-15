import React from "react";
const RepoCard = ({
  name,
  description,
  language,
  stars,
  children,
}) => {
  return (
    <div className="bg-[#161b22] border cursor-pointer border-gray-800 p-4 rounded-xl hover:border-gray-600 transition">

      <h3 className="text-blue-400 font-semibold cursor-pointer hover:underline">
        {name}
      </h3>

      <p className="text-sm text-gray-400 mt-1">
        {description}
      </p>

      <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
        <span>● {language}</span>
        <span>⭐ {stars}</span>
      </div>

      <div className="mt-2">
        {children}
      </div>

    </div>
  );
};

export default RepoCard;
