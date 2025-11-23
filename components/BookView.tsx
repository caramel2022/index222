import React from 'react';
import { ResourceData, ModuleData } from '../types';
import { BOOK_MODULES } from '../constants';
import { ModuleCard } from './ModuleCard';
import { ArrowRight, BookOpen } from 'lucide-react';

interface BookViewProps {
  resource: ResourceData;
  onBack: () => void;
  onModuleSelect: (module: ModuleData) => void;
}

export const BookView: React.FC<BookViewProps> = ({ resource, onBack, onModuleSelect }) => {
  const modules = BOOK_MODULES.filter(m => m.resourceId === resource.id);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="mb-10">
        <button 
            onClick={onBack}
            className="mb-4 flex items-center gap-2 text-slate-500 hover:text-cyan-600 transition-colors font-bold text-sm bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 w-fit"
        >
            <ArrowRight size={18} />
            <span>العودة للكتب</span>
        </button>
        
        <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
            {/* Book Thumbnail (Small) */}
            <div className={`w-20 h-28 ${resource.colorClass} rounded-md shadow-lg flex items-center justify-center text-white shrink-0 hidden md:flex`}>
                <BookOpen size={24} />
            </div>

            <div>
                <h2 className="text-3xl font-black text-slate-900 mb-2">
                    {resource.title}
                </h2>
                <p className="text-slate-500 font-medium text-lg">
                    اختر المكون لاستعراض الدروس والمحتويات
                </p>
            </div>
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pb-20">
        {modules.map((module) => (
          <ModuleCard 
            key={module.id} 
            data={module} 
            onClick={() => onModuleSelect(module)}
          />
        ))}
      </div>

      {modules.length === 0 && (
           <div className="text-center py-20 text-slate-400 font-medium">
               لا توجد مكونات مضافة لهذا الكتاب حالياً
           </div>
      )}
    </div>
  );
};