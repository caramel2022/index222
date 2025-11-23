
import React, { useState } from 'react';
import { ModuleData, LessonData } from '../types';
import { MODULE_CONTENTS } from '../constants';
import { LessonCard } from './LessonCard';
import { ArrowRight, Scroll, Heart, Users, Scale, HandHelping, Lightbulb, FileText, Moon, Sparkles, ArrowLeft, BookOpen, Download } from 'lucide-react';

interface IslamicUnitViewProps {
  module: ModuleData;
  onBack: () => void;
}

// Simple text-based card for lessons without images (Square Version)
const SimpleLessonCard: React.FC<{ lesson: LessonData, index: number }> = ({ lesson, index }) => {
  const hasLink = lesson.downloadUrl && lesson.downloadUrl !== '#' && lesson.downloadUrl.trim() !== '';

  return (
    <div className="aspect-square min-h-[220px] bg-white p-6 rounded-3xl shadow-sm border-2 border-slate-100 flex flex-col items-center justify-between text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 group cursor-pointer relative overflow-hidden">
      
      {/* Decorative Background */}
      <div className="absolute -top-10 -left-10 w-32 h-32 rounded-full bg-emerald-50 opacity-50 group-hover:scale-125 transition-transform duration-500"></div>

      {/* Number Badge */}
      <div className="relative z-10 w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-lg border border-white/50 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-colors">
        {index + 1}
      </div>

      {/* Title */}
      <h3 className="relative z-10 text-lg font-bold text-slate-700 group-hover:text-emerald-700 transition-colors line-clamp-2 px-2">
        {lesson.title}
      </h3>

      {/* Download Button */}
      <button 
        onClick={() => hasLink ? window.open(lesson.downloadUrl, '_blank') : null}
        disabled={!hasLink}
        className={`relative z-10 w-full py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-sm 
        ${hasLink 
          ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-200/50 cursor-pointer' 
          : 'bg-slate-50 text-slate-400 cursor-not-allowed'
        }`}
      >
          <Download size={16} />
          <span>{hasLink ? 'تحميل المورد' : 'قريباً'}</span>
      </button>
    </div>
  );
};

export const IslamicUnitView: React.FC<IslamicUnitViewProps> = ({ module, onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    {
      id: 'quran',
      title: 'القرآن الكريم',
      icon: Scroll,
      colorClass: 'bg-emerald-600',
      sideColor: '#047857', // emerald-700
      description: 'تلاوة وفهم سور القرآن الكريم المقررة.'
    },
    {
      id: 'tazkiyah',
      title: 'التزكية',
      icon: Heart,
      colorClass: 'bg-violet-600',
      sideColor: '#6d28d9', // violet-700
      description: 'التربية الروحية وتزكية النفس.'
    },
    {
      id: 'iqtida',
      title: 'الاقتداء',
      icon: Users,
      colorClass: 'bg-indigo-600',
      sideColor: '#4338ca', // indigo-700
      description: 'دراسة سيرة الرسول صلى الله عليه وسلم.'
    },
    {
      id: 'qist',
      title: 'القسط',
      icon: Scale,
      colorClass: 'bg-blue-600',
      sideColor: '#1d4ed8', // blue-700
      description: 'العدل والحقوق والواجبات.'
    },
    {
      id: 'istijaba',
      title: 'الاستجابة',
      icon: HandHelping,
      colorClass: 'bg-amber-600',
      sideColor: '#b45309', // amber-700
      description: 'العبادات والمعاملات.'
    },
    {
      id: 'hikmah',
      title: 'الحكمة',
      icon: Lightbulb,
      colorClass: 'bg-cyan-600',
      sideColor: '#0891b2', // cyan-700
      description: 'حكم وأخلاق نبوية.'
    },
    {
      id: 'summaries',
      title: 'الملخصات',
      icon: FileText,
      colorClass: 'bg-slate-600',
      sideColor: '#334155', // slate-700
      description: 'ملخصات مركزة لجميع الدروس.'
    }
  ];

  // Logic to retrieve specific lessons based on category and module
  const getLessons = (catId: string) => {
      // Specific case for Al-Asas (101) -> Unit 1 (1011) -> Quran
      // Note: We are now returning all lessons associated with this module since we populated the constants with the full list
      if (module.id === 1011 && catId === 'quran') {
          return MODULE_CONTENTS.filter(l => l.moduleId === 1011);
      }
      
      // Placeholder for future logic - Returning empty for now if logic not defined for other modules in this specific view
      // However, this view seems to be a template not currently fully used by App.tsx mapping?
      // App.tsx uses ModuleView for Islamic education mostly.
      // If IslamicUnitView is used, we need to implement the filtering.
      
      return [];
  };

  const activeLessons = selectedCategory ? getLessons(selectedCategory) : [];
  const currentCategoryData = categories.find(c => c.id === selectedCategory);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      
      {/* 3D Glassy Header */}
      <div className="mb-12 relative perspective-1000 z-20">
        <button 
            onClick={() => selectedCategory ? setSelectedCategory(null) : onBack()}
            className="absolute -top-12 right-0 z-10 flex items-center gap-2 text-slate-600 hover:text-cyan-600 transition-colors font-bold text-sm bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow-sm border border-white/50"
        >
            <ArrowRight size={18} />
            <span>{selectedCategory ? 'العودة للمكونات' : 'العودة للوحدات'}</span>
        </button>

        <div className="relative w-full transform transition-all duration-500 hover:scale-[1.01] hover:rotate-x-1 group">
            {/* Deep Shadow Blob */}
            <div className={`absolute -inset-4 ${module.colorClass} opacity-20 blur-3xl rounded-[4rem] group-hover:opacity-30 transition-opacity duration-500 animate-pulse`}></div>
            
            {/* Glass Box */}
            <div className="relative bg-gradient-to-br from-emerald-50 via-white to-white backdrop-blur-3xl border-2 border-white/80 rounded-[2.5rem] p-8 md:p-10 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] overflow-hidden">
                
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-right">
                    {/* 3D Icon Box */}
                    <div className="relative shrink-0 perspective-500">
                        <div className={`
                            w-28 h-28 rounded-3xl ${selectedCategory && currentCategoryData ? currentCategoryData.colorClass : module.colorClass} 
                            flex items-center justify-center text-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.2)] 
                            transform rotate-[-5deg] group-hover:rotate-0 transition-transform duration-500 border-4 border-white/30
                        `}>
                            {selectedCategory && currentCategoryData ? <currentCategoryData.icon size={56} /> : <Moon size={56} />}
                        </div>
                    </div>

                    <div className="flex-1 space-y-3">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/50 border border-emerald-200/60 backdrop-blur-md text-sm font-black text-emerald-700 shadow-sm">
                            <Sparkles size={14} />
                            <span>التربية الإسلامية</span>
                        </div>
                        
                        <h2 className="text-4xl md:text-6xl font-aref font-bold leading-tight tracking-wide drop-shadow-sm text-slate-800">
                            {selectedCategory && currentCategoryData ? `${module.title} - ${currentCategoryData.title}` : module.title}
                        </h2>
                        
                        <p className="text-slate-500 font-aref text-xl md:text-2xl max-w-2xl opacity-90 leading-relaxed">
                            {selectedCategory 
                              ? 'استعرض الدروس والموارد الرقمية المتاحة'
                              : 'اختر المكون لعرض الدروس والموارد الرقمية المرتبطة به'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* View Switcher */}
      {!selectedCategory ? (
        /* Categories Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 relative z-10">
            {categories.map((category) => (
            <div 
                key={category.id} 
                onClick={() => setSelectedCategory(category.id)}
                className="group relative w-full h-[240px] cursor-pointer perspective-1000"
            >
                <div className="relative w-full h-full transform transition-transform duration-200 ease-out group-hover:-translate-y-2 group-hover:rotate-x-2">
                    
                    {/* Side/Depth */}
                    <div 
                    className="absolute inset-x-0 top-full h-4 rounded-b-2xl origin-top transform"
                    style={{ backgroundColor: category.sideColor }}
                    ></div>
                    
                    {/* Shadow */}
                    <div className={`absolute -bottom-8 inset-x-8 h-6 bg-slate-900/10 blur-lg rounded-full transition-all duration-200 group-hover:scale-105`} />

                    {/* Card Content */}
                    <div className={`
                        relative h-full w-full rounded-2xl overflow-hidden
                        ${category.colorClass}
                        shadow-inner border-t border-white/20
                        flex flex-col items-center justify-center p-6 text-center
                    `}>
                        {/* Texture */}
                        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/islamic-pattern.png')] mix-blend-overlay pointer-events-none"></div>
                        
                        <div className="relative z-10 flex flex-col items-center gap-4">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                <category.icon size={32} className="text-white" />
                            </div>

                            <div>
                                <h3 className="text-2xl font-black text-white drop-shadow-md mb-1">
                                    {category.title}
                                </h3>
                                <p className="text-xs text-white/80 font-medium line-clamp-2">
                                    {category.description}
                                </p>
                            </div>

                            <div className="mt-2 bg-white/20 hover:bg-white/30 transition-colors px-4 py-1.5 rounded-full flex items-center gap-2 text-white text-xs font-bold cursor-pointer">
                                <span>دخول القسم</span>
                                <ArrowLeft size={12} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            ))}
        </div>
      ) : (
        /* Lessons Grid */
        <div>
            {activeLessons.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-500">
                    {activeLessons.map((lesson, index) => (
                        // Using SimpleLessonCard here for text-only view as requested
                        <SimpleLessonCard key={lesson.id} lesson={lesson} index={index} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-80 bg-white/50 backdrop-blur-sm rounded-3xl border-2 border-dashed border-emerald-200 text-emerald-700/50 relative z-10 animate-in zoom-in duration-300">
                    <BookOpen size={64} className="mb-4 opacity-50" />
                    <p className="text-xl font-bold font-aref">عفواً، لا توجد دروس مضافة حالياً لهذا القسم</p>
                    <p className="text-sm mt-2 text-slate-500">سيتم إضافة المحتوى قريباً</p>
                </div>
            )}
        </div>
      )}

    </div>
  );
};
