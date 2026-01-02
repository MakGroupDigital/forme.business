
import React from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: string;
  trend?: string;
  color?: string; 
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, trend, color = 'blue' }) => {
  const colorMap: Record<string, string> = {
    blue: 'border-blue-900 text-blue-900 bg-blue-50/30',
    yellow: 'border-yellow-400 text-yellow-600 bg-yellow-50/30',
    red: 'border-red-600 text-red-600 bg-red-50/30',
    emerald: 'border-emerald-600 text-emerald-600 bg-emerald-50/30',
  };

  const activeStyle = colorMap[color] || colorMap.blue;

  return (
    <div className={`bg-white p-4 md:p-6 rounded-2xl border-l-8 card-shadow flex items-center justify-between transition-transform hover:-translate-y-1 ${activeStyle}`}>
      <div className="flex-1">
        <p className="text-slate-500 text-[8px] md:text-[10px] font-black uppercase tracking-widest mb-1">{title}</p>
        <div className="flex items-center space-x-2 md:space-x-3">
            <h3 className="text-xl md:text-3xl font-black text-slate-900 tracking-tighter">{value}</h3>
            {trend && (
                <span className="text-[8px] md:text-[10px] font-black text-blue-900 bg-yellow-400 px-2 py-0.5 rounded-full uppercase">
                   +{trend}
                </span>
            )}
        </div>
      </div>
      <div className={`w-10 md:w-14 h-10 md:h-14 rounded-xl flex items-center justify-center bg-white border shadow-inner flex-shrink-0 ${activeStyle}`}>
        <i className={`fas ${icon} text-base md:text-xl`}></i>
      </div>
    </div>
  );
};

export default StatsCard;
