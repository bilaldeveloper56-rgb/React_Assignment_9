import React from "react";
import RepoCard from "./RepoCard";
const RepositoryList = ({ repos }) => {
  return (
    <div className="flex-1">
      <div className="flex gap-6 border-b border-gray-800 pb-2 mb-4 text-sm">
        <span className="border-b-2 border-orange-500 pb-1 cursor-pointer">
          Overview
        </span>
        <span className="text-gray-400 cursor-pointer">Repositories</span>
        <span className="text-gray-400 cursor-pointer">Projects</span>
        <span className="text-gray-400 cursor-pointer">Stars</span>
      </div>

      <h2 className="text-lg font-semibold mb-4">Popular repositories</h2>

      <div className="grid grid-cols-2 gap-4">
        {repos.map((repo, index) => (
          <RepoCard key={index} {...repo}>
            <span className="text-xs text-gray-500">Open Source</span>
          </RepoCard>
        ))}
      </div>
    </div>
  );
};

export default RepositoryList;
