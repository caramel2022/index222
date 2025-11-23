
import React from 'react';
import { LessonData } from '../types';
import { Download, PlayCircle, ExternalLink } from 'lucide-react';

interface LessonCardProps {
  data: LessonData;
}

export const LessonCard: React.FC<LessonCardProps> = ({ data }) => {
  const hasLink = data.downloadUrl && data.downloadUrl !== '#' && data.downloadUrl.trim() !== '';

  const handleDownload = () => {
    if (hasLink) {
      window.open(data.downloadUrl, '_blank');
    }
  };

  return (
    <div className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:translate-y-[-5px]">
      
      {/* Image Container */}
      <div className={`relative aspect-video overflow-hidden bg-slate-100 ${hasLink ? 'cursor-pointer' : ''}`} onClick={handleDownload}>
        <img 
          src={data.imageUrl} 
          alt={data.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Overlay on Hover */}
        {hasLink && (
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <PlayCircle className="text-white w-12 h-12 drop-shadow-lg transform scale-90 group-hover:scale-100 transition-transform" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-black text-slate-800 mb-4">{data.title}</h3>
        
        <div className="mt-auto pt-4 border-t border-slate-100">
            <button 
              onClick={handleDownload}
              className={`
                w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-colors shadow-lg 
                ${hasLink 
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-200/50 cursor-pointer' 
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }
              `}
              disabled={!hasLink}
            >
                {hasLink ? <Download size={16} /> : <ExternalLink size={16} />}
                <span>{hasLink ? 'تحميل المورد' : 'قريباً'}</span>
            </button>
        </div>
      </div>
    </div>
  );
};
