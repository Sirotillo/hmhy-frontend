import React from "react";
import type { DetailStatCardProps } from "../../../../@types/home.type";

export const DetailStatCard: React.FC<DetailStatCardProps> = ({
  title,
  mainIcon: Icon,
  mainIconColor,
  rows,
  isLoading,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-4 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-2 font-bold text-gray-700">
        <Icon className={`w-5 h-5 ${mainIconColor}`} />
        {title}
      </div>

      {isLoading ? (
        <div className="space-y-3 animate-pulse">
          <div className="h-12 bg-gray-50 rounded-xl" />
          <div className="h-12 bg-gray-50 rounded-xl" />
        </div>
      ) : (
        <div className="space-y-3">
          {rows.map((row, idx) => (
            <div
              key={idx}
              className={`flex justify-between items-center ${row.bgColor} px-4 py-3 rounded-xl`}
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-600">
                <row.icon className={`w-4 h-4 ${row.textColor}`} />
                {row.label}
              </div>
              <span className={`font-bold ${row.textColor}`}>{row.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
