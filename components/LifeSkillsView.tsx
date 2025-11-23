
import React from 'react';
import { LevelData, ResourceData } from '../types';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import { ResourceCard } from './ResourceCard';

interface LifeSkillsViewProps {
  level: LevelData;
  onBack: () => void;
  onBookSelect: (resource: ResourceData) => void;
}

export const LifeSkillsView: React.FC<LifeSkillsViewProps> = ({ level, onBack, onBookSelect }) => {
  
  // Replicating the Life Skills Book configuration (using ID 501 to link to existing modules)
  const lifeSkillsBook: ResourceData = {
    id: 501,
    levelId: level.id,
    subjectId: 5,
    title: "كتاب المهارات الحياتية",
    type: "مقرر دراسي",
    colorClass: "bg-teal-600"
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="mb-10">
        <button 
            onClick={onBack}
            className="mb-4 flex items-center gap-2 text-slate-500 hover:text-teal-600 transition-colors font-bold text-sm bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 w-fit"
        >
            <ArrowRight size={18} />
            <span>العودة للمستويات</span>
        </button>
        
        <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
            {/* Icon Box */}
            <div className="w-20 h-20 bg-teal-500 rounded-2xl shadow-lg flex items-center justify-center text-white shrink-0 transform -rotate-3 border-4 border-white">
                <HeartHandshake size={40} />
            </div>

            <div>
                <h2 className="text-3xl font-black text-slate-900 mb-2">
                    الموارد الرقمية
                </h2>
                <p className="text-slate-500 font-medium text-lg">
                   {level.title} - مادة المهارات الحياتية
                </p>
            </div>
        </div>
      </div>

      {/* Single Book Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 pb-20">
          <ResourceCard 
            data={lifeSkillsBook}
            onClick={() => onBookSelect(lifeSkillsBook)}
          />
      </div>
    </div>
  );
};
