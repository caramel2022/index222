import React from 'react';
import { ResourceData } from '../types';
import { Book, Download } from 'lucide-react';

interface ResourceCardProps {
  data: ResourceData;
  onClick?: () => void;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({ data, onClick }) => {
  // Check if we should hide the download button (Level 1 + Islamic Education)
  const hideDownload = data.levelId === 1 && data.subjectId === 1;

  return (
    <div 
      onClick={onClick}
      className="group relative w-full h-[300px] cursor-pointer perspective-1000 flex justify-center"
    >
      {/* The Book Container - Tilts on hover */}
      <div className="relative w-[200px] h-full transform transition-transform duration-300 ease-out group-hover:-translate-y-4 group-hover:rotate-y-12 group-hover:rotate-x-6 preserve-3d">
        
        {/* Book Cover (Front) */}
        <div className={`
          absolute inset-0 z-20 rounded-r-md rounded-l-sm shadow-2xl
          ${data.colorClass}
          flex flex-col items-center p-4 text-center
          border-l-4 border-white/20
        `}>
            {/* Texture Overlay */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/40 to-transparent pointer-events-none mix-blend-overlay"></div>
            
            {/* Top Decorative Band */}
            <div className="w-full h-2 bg-white/30 mb-6 mt-2 rounded-full"></div>

            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm shadow-inner">
                <Book className="text-white w-8 h-8" />
              </div>
              <h3 className="text-lg font-black text-white leading-snug drop-shadow-md">
                {data.title}
              </h3>
              <span className="text-xs text-white/80 mt-2 font-medium border border-white/30 px-2 py-0.5 rounded">
                {data.type}
              </span>
            </div>

            {/* Bottom Decorative Band */}
            <div className="w-full h-8 bg-white/10 mt-4 rounded flex items-center justify-center">
                 <span className="text-[10px] text-white font-bold tracking-widest opacity-70">EDUCATION</span>
            </div>
        </div>

        {/* Book Spine (Left Side) */}
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-slate-800 transform -translate-x-8 rotate-y-90 origin-right z-10 rounded-l-sm flex flex-col items-center justify-center overflow-hidden shadow-inner">
            <div className="text-white/50 text-[10px] font-bold rotate-90 whitespace-nowrap tracking-widest">
               {data.title.substring(0, 15)}...
            </div>
        </div>

        {/* Pages (Right Side/Top) - Simulated */}
        <div className="absolute right-2 top-1 bottom-1 w-4 bg-white transform translate-z-[-2px] rounded-r-sm border-l border-slate-200 shadow-sm"></div>
        <div className="absolute top-0 left-0 right-0 h-4 bg-white transform rotate-x-90 origin-bottom translate-y-[-4px] z-0"></div>

        {/* Download Button Overlay on Hover - Hidden for Level 1 Islamic Education */}
        {!hideDownload && (
          <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
              <button className="bg-slate-900 text-white px-4 py-2 rounded-full shadow-xl flex items-center gap-2 text-xs font-bold whitespace-nowrap hover:bg-slate-800">
                  <Download size={14} />
                  تحميل المورد
              </button>
          </div>
        )}

      </div>
      
      {/* Floor Shadow */}
      <div className="absolute bottom-0 w-32 h-4 bg-black/20 blur-lg rounded-[100%] group-hover:scale-90 transition-transform duration-300 delay-75"></div>
    </div>
  );
};