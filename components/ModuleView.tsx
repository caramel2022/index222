
import React from 'react';
import { ModuleData, LessonData } from '../types';
import { MODULE_CONTENTS } from '../constants';
import { LessonCard } from './LessonCard';
import { ArrowRight, LayoutList, Info, Sparkles, Download } from 'lucide-react';

interface ModuleViewProps {
  module: ModuleData;
  onBack: () => void;
}

// Simple text-based card for lessons without images (Updated to Square Design with Dynamic Colors)
const SimpleLessonCard: React.FC<{ lesson: LessonData, index: number, defaultColorClass: string }> = ({ lesson, index, defaultColorClass }) => {
  
  // Use lesson specific color if available, otherwise fallback to module default
  const effectiveColorClass = lesson.colorClass || defaultColorClass;

  // Extract base color name (e.g., 'rose', 'blue') from the class string 'bg-rose-500'
  const baseColor = effectiveColorClass.split('-')[1] || 'slate';

  // Construct derived classes dynamically
  const bgLight = `bg-${baseColor}-50`;
  const bgMedium = `bg-${baseColor}-100`;
  const textDark = `text-${baseColor}-700`;
  const borderLight = `border-${baseColor}-200`;
  const hoverBorder = `hover:border-${baseColor}-300`;

  const hasLink = lesson.downloadUrl && lesson.downloadUrl !== '#' && lesson.downloadUrl.trim() !== '';

  const handleDownload = () => {
    if (hasLink) {
      window.open(lesson.downloadUrl, '_blank');
    }
  };
  
  return (
    <div className={`
      aspect-square min-h-[220px]
      ${bgLight} p-6 rounded-3xl shadow-sm border-2 ${borderLight}
      flex flex-col items-center justify-between text-center
      hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group
      ${hoverBorder}
      relative overflow-hidden
    `}>
       {/* Decorative Background Element */}
       <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-${baseColor}-200 opacity-20 group-hover:scale-125 transition-transform duration-500`}></div>
       <div className={`absolute -bottom-10 -left-10 w-24 h-24 rounded-full bg-${baseColor}-200 opacity-20 group-hover:scale-110 transition-transform duration-500 delay-75`}></div>

       {/* Number Badge */}
       <div className={`
          relative z-10 w-12 h-12 rounded-xl ${bgMedium} ${textDark} 
          flex items-center justify-center font-black text-xl border border-white/50 shadow-sm
          group-hover:scale-110 transition-transform
       `}>
         {index + 1}
       </div>

       {/* Title */}
       <h3 className={`relative z-10 text-lg font-bold text-slate-700 group-hover:${textDark} transition-colors line-clamp-2 px-2`}>
          {lesson.title}
       </h3>

       {/* Download Button */}
       <button 
          onClick={handleDownload}
          disabled={!hasLink}
          className={`
          relative z-10 w-full py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2
          transition-all shadow-sm border
          ${hasLink 
             ? `bg-${baseColor}-600 text-white hover:bg-${baseColor}-700 border-transparent shadow-md cursor-pointer`
             : `bg-white text-slate-400 border-${baseColor}-100 cursor-not-allowed opacity-60`
          }
       `}>
          <Download size={16} />
          <span>{hasLink ? 'تحميل المورد' : 'قريباً'}</span>
       </button>
    </div>
  );
};

export const ModuleView: React.FC<ModuleViewProps> = ({ module, onBack }) => {
  // Filter contents for this specific module
  const lessons = MODULE_CONTENTS.filter(l => l.moduleId === module.id);

  // Check if this module should use the Simple Text View 
  // Including ALL Islamic Education books from Level 1 to 6
  const isSimpleView = (
    // Level 1
    module.resourceId === 101 || module.resourceId === 102 || 
    module.resourceId === 103 || module.resourceId === 104 || 
    // Level 2
    module.resourceId === 201 || module.resourceId === 211 ||
    module.resourceId === 212 || module.resourceId === 213 ||
    // Level 3
    module.resourceId === 301 || module.resourceId === 302 ||
    // Level 4
    module.resourceId === 401 || module.resourceId === 402 || module.resourceId === 403 ||
    // Level 5
    module.resourceId === 511 || module.resourceId === 512 || module.resourceId === 513 ||
    // Level 6
    module.resourceId === 601 || module.resourceId === 602 || module.resourceId === 603
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      
       {/* 3D Glassy Header */}
       <div className="mb-16 relative perspective-1000 z-20">
        <button 
            onClick={onBack}
            className="absolute -top-12 right-0 z-10 flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors font-bold text-sm bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow-sm border border-white/50"
        >
            <ArrowRight size={18} />
            <span>العودة</span>
        </button>

        <div className="relative w-full transform transition-all duration-500 hover:scale-[1.01] hover:rotate-x-1 group">
            {/* Deep Shadow Blob */}
            <div className={`absolute -inset-4 ${module.colorClass} opacity-20 blur-3xl rounded-[4rem] group-hover:opacity-30 transition-opacity duration-500 animate-pulse`}></div>
            
            {/* Glass Box - Updated for Light Glassy 3D Effect */}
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
                            <LayoutList size={64} />
                            <div className="absolute top-3 right-3 w-8 h-8 bg-white/30 rounded-full blur-[2px]"></div>
                            <div className="absolute bottom-3 left-3 w-24 h-24 bg-black/10 rounded-full blur-xl"></div>
                        </div>
                    </div>

                    <div className="flex-1 space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50/80 border border-slate-200/60 backdrop-blur-md text-sm font-black text-slate-600 shadow-sm">
                            <Sparkles size={14} className="text-amber-500 fill-amber-500" />
                            <span>الموارد الرقمية</span>
                        </div>
                        
                        {/* Updated Title Font & Colors */}
                        <h2 className="text-5xl md:text-7xl font-aref font-bold leading-tight tracking-wide drop-shadow-lg">
                             <span className="text-slate-600/80">موارد: </span>
                             <span className={`text-transparent bg-clip-text bg-gradient-to-r from-slate-800 to-slate-600 drop-shadow-sm`}>
                                {module.title}
                             </span>
                        </h2>
                        
                        <p className="text-slate-600 font-aref text-xl md:text-2xl max-w-2xl opacity-90 leading-relaxed">
                            استعرض وحمل الموارد الرقمية المتاحة لهذا المكون بشكل تفاعلي
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Lessons Grid */}
      {lessons.length > 0 ? (
        <div className={`grid grid-cols-1 ${isSimpleView ? 'sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'} gap-6 relative z-10`}>
            {lessons.map((lesson, idx) => (
                isSimpleView ? (
                   <SimpleLessonCard key={lesson.id} lesson={lesson} index={idx} defaultColorClass={module.colorClass} />
                ) : (
                   <LessonCard key={lesson.id} data={lesson} />
                )
            ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-64 bg-white rounded-3xl border-2 border-dashed border-slate-200 text-slate-400 relative z-10">
            <Info size={48} className="mb-4 opacity-50" />
            <p className="text-lg font-bold">عفواً، لا توجد موارد مضافة حالياً لهذا القسم</p>
            <p className="text-sm mt-1">يرجى التحقق من الأقسام الأخرى</p>
        </div>
      )}
    </div>
  );
};
