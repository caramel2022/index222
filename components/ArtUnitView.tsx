
import React from 'react';
import { ModuleData } from '../types';
import { MODULE_CONTENTS } from '../constants';
import { LessonCard } from './LessonCard';
import { ArrowRight, Palette, Sparkles } from 'lucide-react';

interface ArtUnitViewProps {
  module: ModuleData;
  onBack: () => void;
}

export const ArtUnitView: React.FC<ArtUnitViewProps> = ({ module, onBack }) => {
  const lessons = MODULE_CONTENTS.filter(l => l.moduleId === module.id);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header with Artistic styling */}
       <div className="mb-12 relative perspective-1000 z-20">
         <button 
            onClick={onBack}
            className="absolute -top-10 right-0 z-10 flex items-center gap-2 text-slate-600 hover:text-fuchsia-600 transition-colors font-bold text-sm bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow-sm border border-white/50"
        >
            <ArrowRight size={18} />
            <span>العودة للوحدات</span>
        </button>

        <div className="relative w-full p-8 md:p-12 rounded-[3rem] bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 shadow-2xl text-white overflow-hidden">
            {/* Artistic blobs */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
            
            <div className="relative z-10 flex items-center gap-6">
                <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-inner transform rotate-6 border border-white/30">
                     <Palette size={48} className="text-white" />
                </div>
                <div>
                    <div className="flex items-center gap-2 mb-2 opacity-90">
                        <Sparkles size={16} className="text-yellow-300" />
                        <span className="text-sm font-bold tracking-wider uppercase">التربية الفنية</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black font-aref mb-2">{module.title}</h2>
                    <p className="text-white/80 text-lg">إبداع، وتعبير فني، ومهارات يدوية</p>
                </div>
            </div>
        </div>
       </div>

       {/* Lessons Grid */}
       {lessons.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {lessons.map((lesson) => (
                <LessonCard key={lesson.id} data={lesson} />
            ))}
        </div>
       ) : (
         <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
             <Palette size={48} className="mx-auto text-slate-300 mb-4" />
             <p className="text-slate-400 font-bold text-lg">سيتم إضافة الدروس قريباً</p>
         </div>
       )}
    </div>
  );
};
