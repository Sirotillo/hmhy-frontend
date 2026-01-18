import React from "react";
import type { StatCardProps } from "../../../../@types/home.type";

const colorMap = {
  blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-600",
  green: "bg-green-50 text-green-600 group-hover:bg-green-600",
  purple: "bg-purple-50 text-purple-600 group-hover:bg-purple-600",
  yellow: "bg-yellow-50 text-yellow-600 group-hover:bg-yellow-600",
};

export const StatCard: React.FC<StatCardProps> = ({
  title,
  count,
  subText,
  icon: Icon,
  color,
  isLoading,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className="group relative bg-white rounded-[24px] p-6 shadow-sm border border-gray-50 cursor-pointer
                 transition-all duration-300 ease-out flex flex-col justify-between h-48
                 hover:shadow-2xl hover:-translate-y-2 active:scale-95 w-full"
    >
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h3 className="text-gray-500 font-semibold text-sm uppercase tracking-wider">
            {title}
          </h3>
          {isLoading ? (
            <div className="h-10 w-24 bg-gray-100 animate-pulse rounded-lg mt-2" />
          ) : (
            <p className="text-4xl font-bold text-gray-900 mt-1">{count}</p>
          )}
        </div>
        <div
          className={`p-4 rounded-2xl transition-all duration-300 group-hover:text-white group-hover:rotate-6 ${colorMap[color]}`}
        >
          <Icon size={26} />
        </div>
      </div>

      <div className="flex items-center gap-2 mt-4">
        <span className="flex h-2 w-2 rounded-full bg-current opacity-60 animate-pulse" />
        <p className="text-[13px] text-gray-400 font-medium italic">
          {subText}
        </p>
      </div>
    </div>
  );
};
