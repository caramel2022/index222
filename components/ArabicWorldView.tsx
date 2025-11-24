


import React from 'react';
import { ResourceData } from '../types';
import { LEVELS } from '../constants';
import { ArrowRight, Type, Gamepad2, Files, Sparkles } from 'lucide-react';

interface ArabicWorldViewProps {
  resource: ResourceData;
  onBack: () => void;
}

export const ArabicWorldView: React.FC<ArabicWorldViewProps> = ({ resource, onBack }) => {

  const levelTitle = LEVELS.find(l => l.id === resource.levelId)?.title || "المستوى";

  const sections = [
    {
      id: 1,
      title: "الحروف الهجائية",
      icon: Type,
      color: "bg-amber-500",
      borderColor: "border-amber-600",
      shadowColor: "shadow-amber-200",
      description: "تعلم الحروف العربية بطريقة ممتعة وتفاعلية"
    },
    {
      id: 2,
      title: "ألعاب تربوية",
      icon: Gamepad2,
      color: "bg-indigo-500",
      borderColor: "border-indigo-600",
      shadowColor: "shadow-indigo-200",
      description: "أنشطة وألعاب لتعزيز المهارات اللغوية"
    },
    {
      id: 3,
      title: "ملفات تعليمية",
      icon: Files,
      color: "bg-cyan-500",
      borderColor: "border-cyan-600",
      shadowColor: "shadow-cyan-200",
      description: "أوراق عمل وبطاقات تعليمية جاهزة للتحميل"
    }
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      
      {/* Header */}
      <div className="mb-12 relative z-20">
        <button 
            onClick={onBack}
            className="mb-6 flex items-center gap-2 text-slate-500 hover:text-amber-600 transition-colors font-bold text-sm bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 w-fit"
        >
            <ArrowRight size={18} />
            <span>العودة للكتب</span>
        </button>

        <div className="relative w-full p-8 md:p-12 rounded-[3rem] bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 shadow-2xl text-white overflow-hidden perspective-1000">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                <div className="w-32 h-32 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center shadow-inner transform -rotate-6 border-4 border-white/30">
                     <span className="text-6xl font-bold">أ</span>
                </div>
                <div className="text-center md:text-right">
                    <div className="inline-flex items-center gap-2 mb-3 bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full border border-white/30">
                        <Sparkles size={16} className="text-yellow-300" />
                        <span className="text-sm font-bold tracking-wider">{levelTitle}</span>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-black font-aref mb-4 leading-tight">{resource.title}</h2>
                    <p className="text-white/90 text-xl font-medium max-w-2xl">رحلة ممتعة في عالم الحروف والكلمات لتعزيز مهارات القراءة والكتابة</p>
                </div>
            </div>
        </div>
      </div>

      {/* Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {sections.map((section) => (
            <div key={section.id} className="group relative h-[300px] cursor-pointer perspective-1000">
                <div className="relative w-full h-full transform transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:rotate-x-1">
                    
                    {/* Shadow */}
                    <div className={`absolute -bottom-8 inset-x-8 h-8 ${section.color.replace('bg-', 'bg-')} opacity-20 blur-xl rounded-full transition-all duration-300 group-hover:scale-110`}></div>

                    <div className={`
                        relative h-full w-full rounded-[2.5rem] bg-white border-2 border-slate-50
                        flex flex-col items-center justify-center p-8 text-center
                        shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden
                    `}>
                        {/* Decorative Circle */}
                        <div className={`absolute -top-10 -right-10 w-40 h-40 ${section.color} opacity-10 rounded-full group-hover:scale-125 transition-transform duration-500`}></div>
                        
                        <div className={`
                            w-24 h-24 rounded-3xl ${section.color} text-white mb-6
                            flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300
                        `}>
                            <section.icon size={48} />
                        </div>

                        <h3 className="text-2xl font-black text-slate-800 mb-3 group-hover:text-amber-600 transition-colors">
                            {section.title}
                        </h3>
                        
                        <p className="text-slate-500 font-medium leading-relaxed">
                            {section.description}
                        </p>

                        <div className={`mt-auto pt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0`}>
                            <span className={`text-sm font-bold ${section.color.replace('bg-', 'text-')} flex items-center gap-1`}>
                                عرض المحتوى <ArrowRight size={14} />
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};