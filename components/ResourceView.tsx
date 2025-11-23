import React from 'react';
import { LevelData, SubjectData, ResourceData } from '../types';
import { RESOURCES } from '../constants';
import { ResourceCard } from './ResourceCard';
import { ArrowRight, LibraryBig, AlertCircle } from 'lucide-react';

interface ResourceViewProps {
  level: LevelData;
  subject: SubjectData;
  onBack: () => void;
  onResourceSelect: (resource: ResourceData) => void;
}

export const ResourceView: React.FC<ResourceViewProps> = ({ level, subject, onBack, onResourceSelect }) => {
  // Filter resources based on current level and subject
  const resources = RESOURCES.filter(r => r.levelId === level.id && r.subjectId === subject.id);

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Header */}
      <div className="mb-10">
        <button 
            onClick={onBack}
            className="mb-4 flex items-center gap-2 text-slate-500 hover:text-cyan-600 transition-colors font-bold text-sm bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 w-fit"
        >
            <ArrowRight size={18} />
            <span>العودة لمواد {level.title}</span>
        </button>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
                <h2 className="text-3xl font-black text-slate-900 flex items-center gap-3 mb-2">
                    <span className={`p-2 rounded-lg ${subject.colorTheme.primary} text-white shadow-lg`}>
                        <LibraryBig size={28} />
                    </span>
                    {subject.title}
                </h2>
                <p className="text-slate-500 font-medium mr-14 text-lg">
                    كتب ومقررات {level.title}
                </p>
            </div>
            
            <div className="bg-blue-50 border border-blue-100 text-blue-800 px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span>عدد الموارد المتاحة: {resources.length}</span>
            </div>
        </div>
      </div>

      {/* Resources Grid */}
      {resources.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16 pb-24 pt-4">
            {resources.map((resource) => (
            <ResourceCard 
                key={resource.id} 
                data={resource} 
                onClick={() => onResourceSelect(resource)}
            />
            ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-64 bg-white rounded-2xl border-2 border-dashed border-slate-200 text-slate-400">
            <AlertCircle size={48} className="mb-4 opacity-50" />
            <p className="text-lg font-bold">لا توجد موارد متاحة حالياً لهذه المادة</p>
            <p className="text-sm mt-1">سيتم إضافة المحتوى قريباً</p>
        </div>
      )}
    </div>
  );
};