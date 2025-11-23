import React from 'react';
import { LevelData, SubjectData } from '../types';
import { SUBJECTS } from '../constants';
import { SubjectCard } from './SubjectCard';
import { ArrowRight, LayoutGrid } from 'lucide-react';

interface LevelViewProps {
  level: LevelData;
  onBack: () => void;
  onSubjectSelect: (subject: SubjectData) => void;
}

export const LevelView: React.FC<LevelViewProps> = ({ level, onBack, onSubjectSelect }) => {
  // Filter logic: Include "الاجتماعيات" (ID 8) only for Levels 4, 5, 6
  const displayedSubjects = SUBJECTS.filter(subject => {
    if (level.id <= 3 && subject.id === 8) {
      return false; // Hide Social Studies for levels 1-3
    }
    return true;
  });

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
           <button 
            onClick={onBack}
            className="mb-4 flex items-center gap-2 text-slate-500 hover:text-cyan-600 transition-colors font-bold text-sm"
          >
            <ArrowRight size={18} />
            <span>العودة للمستويات</span>
          </button>
          <h2 className="text-3xl font-black text-slate-900 flex items-center gap-3">
            <span className={`p-2 rounded-lg ${level.colorTheme.primary} text-white bg-opacity-90 shadow-md`}>
              <LayoutGrid size={24} />
            </span>
            موارد {level.title}
          </h2>
          <p className="text-slate-500 mt-2 font-medium mr-14">اختر المادة الدراسية لاستعراض المحتويات</p>
        </div>
      </div>

      {/* Grid of Subjects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-20">
        {displayedSubjects.map((subject) => (
          <SubjectCard 
            key={subject.id} 
            data={subject} 
            onClick={() => onSubjectSelect(subject)}
          />
        ))}
      </div>
    </div>
  );
};