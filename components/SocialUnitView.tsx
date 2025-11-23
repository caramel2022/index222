

import React from 'react';
import { ModuleData, LessonData } from '../types';
import { MODULE_CONTENTS } from '../constants';
import { LessonCard } from './LessonCard';
import { ArrowRight, Scroll, Globe, Scale, Sparkles, AlertCircle, Download } from 'lucide-react';

interface SocialUnitViewProps {
  module: ModuleData;
  onBack: () => void;
  levelTitle?: string;
}

// Simple text-based card for lessons (reused style)
const SimpleLessonCard: React.FC<{ lesson: LessonData, index: number }> = ({ lesson, index }) => {
    const hasLink = lesson.downloadUrl && lesson.downloadUrl !== '#' && lesson.downloadUrl.trim() !== '';
    const baseColorClass = lesson.colorClass || 'bg-slate-500';
    // Extract color name (e.g., 'amber')
    const colorName = baseColorClass.split('-')[1] || 'slate';

    return (
      <div className={`
        aspect-square min-h-[220px] bg-white p-6 rounded-3xl shadow-sm border-2 border-slate-100 
        flex flex-col items-center justify-between text-center 
        hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-${colorName}-200 
        group cursor-pointer relative overflow-hidden
      `}>
        
        {/* Decorative Background */}
        <div className={`absolute -top-10 -left-10 w-32 h-32 rounded-full bg-${colorName}-50 opacity-50 group-hover:scale-125 transition-transform duration-500`}></div>
  
        {/* Number Badge */}
        <div className={`
            relative z-10 w-12 h-12 rounded-xl bg-${colorName}-50 text-${colorName}-600 
            flex items-center justify-center font-bold text-lg border border-white/50 shadow-sm 
            group-hover:bg-${colorName}-600 group-hover:text-white transition-colors
        `}>
          {index + 1}
        </div>
  
        {/* Title */}
        <h3 className={`relative z-10 text-lg font-bold text-slate-700 group-hover:text-${colorName}-700 transition-colors line-clamp-2 px-2`}>
          {lesson.title}
        </h3>
  
        {/* Download Button */}
        <button 
          onClick={() => hasLink ? window.open(lesson.downloadUrl, '_blank') : null}
          disabled={!hasLink}
          className={`relative z-10 w-full py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-sm 
          ${hasLink 
            ? `bg-${colorName}-600 text-white hover:bg-${colorName}-700 shadow-${colorName}-200/50 cursor-pointer` 
            : 'bg-slate-50 text-slate-400 cursor-not-allowed'
          }`}
        >
            <Download size={16} />
            <span>{hasLink ? 'تحميل المورد' : 'قريباً'}</span>
        </button>
      </div>
    );
};

export const SocialUnitView: React.FC<SocialUnitViewProps> = ({ module, onBack, levelTitle }) => {
  
  // Fetch lessons for this specific module
  const lessons = MODULE_CONTENTS.filter(l => l.moduleId === module.id);

  // Determine Icon based on title or ID logic if needed, otherwise fallback to generic
  let HeaderIcon = Globe;
  if (module.title.includes('التاريخ')) HeaderIcon = Scroll;
  if (module.title.includes('التربية المدنية')) HeaderIcon = Scale;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* 3D Glassy Header */}
      <div className="mb-16 relative perspective-1000 z-20">
        <button 
            onClick={onBack}
            className="absolute -top-12 right-0 z-10 flex items-center gap-2 text-slate-600 hover:text-cyan-600 transition-colors font-bold text-sm bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow-sm border border-white/50"
        >
            <ArrowRight size={18} />
            <span>العودة للمكونات</span>
        </button>

        <div className="relative w-full transform transition-all duration-500 hover:scale-[1.01] hover:rotate-x-1 group">
            {/* Deep Shadow Blob */}
            <div className={`absolute -inset-4 ${module.colorClass} opacity-20 blur-3xl rounded-[4rem] group-hover:opacity-30 transition-opacity duration-500 animate-pulse`}></div>
            
            {/* Glass Box - Light Glassy 3D Style */}
            <div className="relative bg-gradient-to-br from-white/95 via-white/85 to-white/60 backdrop-blur-3xl border-2 border-white/80 rounded-[2.5rem] p-8 md:p-12 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1),inset_0_0_20px_rgba(255,255,255,0.8)] overflow-hidden">
                
                {/* Shine Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-white/30 opacity-80 pointer-events-none mix-blend-overlay"></div>
                <div className="absolute -top-[50%] -right-[50%] w-[100%] h-[100%] bg-gradient-to-b from-white/50 to-transparent transform rotate-45 pointer-events-none"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-right">
                    {/* 3D Icon Box */}
                    <div className="relative shrink-0 perspective-500">
                        <div className={`
                            w-32 h-32 rounded-3xl ${module.colorClass} 
                            flex items-center justify-center text-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)] 
                            transform rotate-[-5deg] group-hover:rotate-0 transition-transform duration-500 border-4 border-white/30 ring-1 ring-black/5
                        `}>
                            <HeaderIcon size={64} />
                            <div className="absolute top-3 right-3 w-8 h-8 bg-white/30 rounded-full blur-[2px]"></div>
                            <div className="absolute bottom-3 left-3 w-24 h-24 bg-black/10 rounded-full blur-xl"></div>
                        </div>
                    </div>

                    <div className="flex-1 space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50/80 border border-slate-200/60 backdrop-blur-md text-sm font-black text-slate-600 shadow-sm">
                            <Sparkles size={14} className="text-amber-500 fill-amber-500" />
                            <span>{levelTitle || 'الاجتماعيات'}</span>
                        </div>
                        
                        <h2 className="text-5xl md:text-7xl font-aref font-bold leading-tight tracking-wide drop-shadow-lg">
                             <span className={`text-transparent bg-clip-text bg-gradient-to-r ${module.colorClass.includes('amber') ? 'from-amber-600 via-orange-600 to-red-600' : 'from-slate-700 to-slate-900'} drop-shadow-sm`}>
                                {module.title}
                             </span>
                        </h2>
                        
                        <p className="text-slate-600 font-aref text-xl md:text-2xl max-w-2xl opacity-90 leading-relaxed">
                            دروس وموارد رقمية تفاعلية لدعم التعلم
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Lessons Grid */}
      {lessons.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-500 relative z-10">
            {lessons.map((lesson, index) => (
                <SimpleLessonCard key={lesson.id} lesson={lesson} index={index} />
            ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-64 bg-white rounded-3xl border-2 border-dashed border-slate-200 text-slate-400 relative z-10">
            <AlertCircle size={48} className="mb-4 opacity-50" />
            <p className="text-lg font-bold">عفواً، لا توجد دروس مضافة حالياً لهذا المكون</p>
            <p className="text-sm mt-1">سيتم إضافة المحتوى قريباً</p>
        </div>
      )}
    </div>
  );
};
