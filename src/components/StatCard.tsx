import React from 'react';

const StatCard = ({ icon: Icon, label, value, trend, trendColor }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="p-3 bg-blue-50 rounded-xl">
          <Icon className="text-blue-600" size={24} />
        </div>
        {trend && (
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${trendColor || 'bg-green-50 text-green-600'}`}>
            {trend}
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className="text-slate-500 text-sm font-medium">{label}</p>
        <h3 className="text-2xl font-bold text-slate-800 mt-1">{value}</h3>
      </div>
    </div>
  );
};

export default StatCard;
