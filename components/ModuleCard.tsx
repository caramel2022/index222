
import React from 'react';
import { ModuleData } from '../types';
import { ArrowLeft } from 'lucide-react';

interface ModuleCardProps {
  data: ModuleData;
  onClick?: () => void;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({ data, onClick }) => {
  const { title, icon: Icon, colorClass } = data;
  
  return (
    <div onClick={onClick} className="group relative w-full h-[180px] cursor-pointer perspective-1000">
      <div className="relative w-full h-full transform transition-transform duration-200 ease-out group-hover:-translate-y-2">
        
        {/* Shadow */}
        <div className={`absolute -bottom-4 inset-x-4 h-4 blur-lg rounded-full transition-all duration-200 group-hover:scale-105 opacity-40 ${colorClass.replace('bg-', 'bg-')}`} />

        {/* Main Card */}
        <div className={`
          relative h-full w-full rounded-3xl overflow-hidden
          ${colorClass}
          flex flex-col items-center justify-center gap-3
          shadow-lg border-t border-white/20
          text-white
        `}>
            {/* Texture/Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none"></div>
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/20 rounded-full blur-2xl"></div>

            {/* Icon */}
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-inner border border-white/30 group-hover:scale-110 transition-transform duration-300">
                <Icon size={32} className="text-white" />
            </div>

            {/* Title */}
            <h3 className="text-xl font-black drop-shadow-md px-4 text-center relative z-10">
                {title}
            </h3>

            {/* Hover Action */}
            <div className="absolute bottom-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 flex items-center gap-1 text-xs font-bold bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full text-white border border-white/30">
                <span>عرض المحتوى</span>
                <ArrowLeft size={12} />
            </div>
        </div>
      </div>
    </div>
  );
};
