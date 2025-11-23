
import React from 'react';
import { TeacherItem } from '../types';
import { ArrowLeft } from 'lucide-react';

interface TeacherSpaceCardProps {
  data: TeacherItem;
  onClick?: () => void;
}

export const TeacherSpaceCard: React.FC<TeacherSpaceCardProps> = ({ data, onClick }) => {
  const { title, icon: Icon, colorClass, sideColor } = data;

  return (
    <div 
      onClick={onClick}
      className="group relative w-full h-[220px] cursor-pointer perspective-1000"
    >
      {/* Container that moves up and down */}
      <div className="relative w-full h-full transform transition-transform duration-200 ease-out group-hover:-translate-y-2 group-active:translate-y-1">
        
        {/* The 3D Depth (Side) */}
        <div 
          className="absolute inset-x-0 top-full h-4 rounded-b-2xl origin-top transform"
          style={{ backgroundColor: sideColor }}
        ></div>

        {/* Shadow */}
        <div className="absolute -bottom-8 inset-x-4 h-6 bg-slate-900/10 blur-xl rounded-full transition-all duration-200 group-hover:scale-105" />

        {/* Card Body */}
        <div className={`
          relative h-full w-full rounded-2xl 
          ${colorClass} 
          p-8 flex flex-col items-center justify-center text-center
          shadow-inner border-t border-white/20
          overflow-hidden
        `}>
          {/* Texture */}
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] mix-blend-overlay pointer-events-none"></div>
          
          {/* Decorative Elements */}
          <div className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-full blur-lg"></div>
          <div className="absolute bottom-4 left-4 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>

          <div className="relative z-10 flex flex-col items-center gap-6">
            <div className="bg-white p-4 rounded-2xl shadow-xl transform -rotate-3 group-hover:rotate-0 transition-transform duration-300">
              <Icon size={40} className={`${colorClass.replace('bg-', 'text-').replace('500', '600')}`} />
            </div>
            
            <h3 className="text-2xl font-black text-white drop-shadow-md">
              {title}
            </h3>

            <div className="w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute bottom-0 inset-x-0 flex justify-center pb-4">
               <div className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full flex items-center gap-2 text-white text-xs font-bold">
                 <span>دخول القسم</span>
                 <ArrowLeft size={12} />
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
