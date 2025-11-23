import React from 'react';
import { SubjectData } from '../types';
import { ArrowLeft } from 'lucide-react';

interface SubjectCardProps {
  data: SubjectData;
  onClick?: () => void;
}

export const SubjectCard: React.FC<SubjectCardProps> = ({ data, onClick }) => {
  const { title, icon: Icon, colorTheme } = data;

  return (
    <div 
      onClick={onClick}
      className="group relative w-full h-[200px] cursor-pointer perspective-1000"
    >
      {/* Container that moves up and down */}
      <div className="relative w-full h-full transform transition-transform duration-200 ease-out group-hover:-translate-y-2 group-active:translate-y-1">
        
        {/* The 3D Depth (Side) */}
        <div 
          className="absolute inset-x-0 top-full h-3 rounded-b-2xl origin-top transform"
          style={{ backgroundColor: colorTheme.secondary }}
        ></div>

        {/* Shadow */}
        <div className="absolute -bottom-6 inset-x-4 h-4 bg-slate-900/10 blur-lg rounded-full transition-all duration-200 group-hover:scale-105" />

        {/* Card Body */}
        <div className={`
          relative h-full w-full rounded-2xl 
          ${colorTheme.primary} 
          p-6 flex flex-col items-center justify-center text-center
          shadow-inner border-t border-white/20
          overflow-hidden
        `}>
          {/* Texture */}
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] mix-blend-overlay pointer-events-none"></div>
          
          {/* Decorative Circle */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10"></div>

          <div className="relative z-10 flex flex-col items-center gap-4">
            <div className="bg-white p-3 rounded-xl shadow-lg transform rotate-3 group-hover:rotate-6 transition-transform duration-300">
              <Icon size={32} className={colorTheme.iconBg} />
            </div>
            
            <h3 className="text-xl font-black text-white drop-shadow-md">
              {title}
            </h3>

            <div className="w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute bottom-4 inset-x-0 flex justify-center">
              <div className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full flex items-center gap-2 text-white text-xs font-bold">
                <span>تصفح الكتب</span>
                <ArrowLeft size={12} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};