
import React from 'react';
import { LevelData, SubjectData } from '../types';
import { ArrowRight, FolderOpen, Download, FileText, Sparkles } from 'lucide-react';

interface DiverseResourcesViewProps {
  level: LevelData;
  subject: SubjectData;
  onBack: () => void;
}

export const DiverseResourcesView: React.FC<DiverseResourcesViewProps> = ({ level, subject, onBack }) => {

  const resources = [
    {
      id: 1,
      title: "مورد رقمي للمستوى 1",
      description: "ملف رقمي تفاعلي شامل للمستوى الأول.",
      levelId: 1,
      downloadUrl: "https://drive.google.com/file/d/1pJbcQSKC4n_b6KEWN6Onf3Bd72hJuZXS/view"
    }
  ];

  // Filter resources for the current level
  const levelResources = resources.filter(r => r.levelId === level.id);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
       {/* Header */}
      <div className="mb-10">
        <button 
            onClick={onBack}
            className="mb-4 flex items-center gap-2 text-slate-500 hover:text-slate-700 transition-colors font-bold text-sm bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 w-fit"
        >
            <ArrowRight size={18} />
            <span>العودة للمستويات</span>
        </button>
        
        <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
            <div className={`w-20 h-20 ${subject.colorTheme.primary} rounded-2xl shadow-lg flex items-center justify-center text-white shrink-0 transform -rotate-3 border-4 border-white`}>
                <FolderOpen size={40} />
            </div>

            <div>
                <h2 className="text-3xl font-black text-slate-900 mb-2">
                    {subject.title}
                </h2>
                <p className="text-slate-500 font-medium text-lg">
                   موارد رقمية متنوعة لدعم التعلم - {level.title}
                </p>
            </div>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {levelResources.length > 0 ? (
            levelResources.map((item) => (
                <div key={item.id} className="group bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden relative">
                    {/* Decorative Blob */}
                    <div className="absolute -top-10 -left-10 w-32 h-32 bg-slate-50 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
                    
                    <div className="relative z-10">
                        <div className="flex items-start justify-between mb-6">
                            <div className="p-4 bg-slate-50 rounded-2xl text-slate-600 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300 shadow-sm">
                                 <FileText size={28} />
                            </div>
                            <div className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 flex items-center gap-1">
                                <Sparkles size={12} />
                                <span>جديد</span>
                            </div>
                        </div>
                        
                        <h3 className="text-xl font-black text-slate-800 mb-2 group-hover:text-slate-900 transition-colors">
                            {item.title}
                        </h3>
                        <p className="text-slate-500 text-sm mb-6 leading-relaxed font-medium">
                            {item.description}
                        </p>

                        <button 
                            onClick={() => window.open(item.downloadUrl, '_blank')}
                            className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200"
                        >
                            <Download size={18} />
                            <span>تحميل المورد</span>
                        </button>
                    </div>
                </div>
            ))
        ) : (
            <div className="col-span-full py-24 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200 text-slate-400">
                <FolderOpen size={64} className="mx-auto mb-4 opacity-50" />
                <p className="text-xl font-bold text-slate-500">لا توجد موارد مضافة حالياً لهذا المستوى</p>
                <p className="text-sm mt-2">يرجى التحقق من المستويات الأخرى</p>
            </div>
        )}
      </div>
    </div>
  );
};
