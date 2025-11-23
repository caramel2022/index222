import React from 'react';
import { LevelData } from '../types';
import { ArrowLeft } from 'lucide-react';

interface LevelCardProps {
  data: LevelData;
  onClick: () => void;
}

export const LevelCard: React.FC<LevelCardProps> = ({ data, onClick }) => {
  const { title, description, icon: Icon, colorTheme } = data;

  // Custom inline style for the darker 3D side
  const sideColorMap: Record<number, string> = {
    1: '#0891b2', // cyan-600
    2: '#0284c7', // sky-600
    3: '#2563eb', // blue-600
    4: '#4f46e5', // indigo-600
    5: '#7c3aed', // violet-600
    6: '#e11d48', // rose-600
  };

  return (
    <div 
      onClick={onClick}
      className="group relative w-full h-[320px] cursor-pointer perspective-1000"
    >
      
      {/* Container that moves up and down */}
      <div className="relative w-full h-full transform transition-transform duration-200 ease-out group-hover:-translate-y-2 group-active:translate-y-1">
        
        {/* The 3D Depth (Side of the box) */}
        <div 
          className="absolute inset-x-0 top-full h-4 rounded-b-3xl origin-top transform -skew-x-0"
          style={{ backgroundColor: sideColorMap[data.id] }}
        ></div>

        {/* The Shadow below the card */}
        <div className={`absolute -bottom-8 inset-x-4 h-6 bg-slate-900/20 blur-xl rounded-full transition-all duration-200 group-hover:scale-110 group-hover:bg-slate-900/30`} />

        {/* Main Face of the Card */}
        <div className={`
          relative h-full w-full rounded-3xl 
          ${colorTheme.primary}
          overflow-hidden border-t border-white/30
          flex flex-col
        `}>
          
          {/* Subtle Grain/Texture overlay */}
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] mix-blend-overlay pointer-events-none"></div>

          {/* Top Decorative Section */}
          <div className="relative h-1/2 p-6 flex flex-col items-center justify-center">
            {/* Floating Bubbles Background */}
            <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-4 left-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
            
            {/* Icon Circle */}
            <div className="relative transform group-hover:scale-110 transition-transform duration-300 ease-out">
              <div className="absolute inset-0 bg-black/10 rounded-full blur-sm translate-y-2"></div>
              <div className="w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center rotate-3 group-hover:rotate-6 transition-transform">
                <Icon size={40} className={colorTheme.text} />
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="h-1/2 bg-white/95 backdrop-blur-sm p-6 flex flex-col items-center text-center justify-between rounded-t-[30px]">
             <div className="transform -translate-y-10">
               <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold bg-white border shadow-sm ${colorTheme.text}`}>
                 المرحلة الابتدائية
               </span>
             </div>

             <div className="-mt-6">
                <h3 className={`text-2xl font-black text-slate-800 mb-2 group-hover:${colorTheme.text} transition-colors`}>
                  {title}
                </h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed line-clamp-2">
                  {description}
                </p>
             </div>

             <div className="w-full mt-4">
               <button className={`
                 w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2
                 bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors border border-slate-200
                 group-hover:border-${colorTheme.primary}
               `}>
                 <span>تصفح الموارد</span>
                 <ArrowLeft size={16} className={colorTheme.text} />
               </button>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};