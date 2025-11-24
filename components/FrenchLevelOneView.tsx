
import React from 'react';
import { ResourceData } from '../types';
import { ArrowRight, Type, Gamepad2, Globe, BookOpen, Sparkles } from 'lucide-react';

interface FrenchLevelOneViewProps {
  resource: ResourceData;
  onBack: () => void;
}

export const FrenchLevelOneView: React.FC<FrenchLevelOneViewProps> = ({ resource, onBack }) => {

  const sections = [
    {
      id: 1,
      title: "Les Alphabets",
      icon: Type,
      color: "bg-indigo-500",
      description: "Apprendre l'alphabet français"
    },
    {
      id: 2,
      title: "Jeux Lecture",
      icon: Gamepad2,
      color: "bg-pink-500",
      description: "Jeux interactifs pour la lecture"
    },
    {
      id: 3,
      title: "Sites Éducatifs",
      icon: Globe,
      color: "bg-cyan-500",
      description: "Ressources en ligne utiles"
    },
    {
      id: 4,
      title: "Des Histoires",
      icon: BookOpen,
      color: "bg-amber-500",
      description: "Contes et histoires pour enfants"
    }
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header */}
      <div className="mb-12 relative z-20">
         <button 
            onClick={onBack}
            className="mb-6 flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors font-bold text-sm bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 w-fit"
        >
            <ArrowRight size={18} />
            <span>Retour aux livres</span>
        </button>

        <div className="relative w-full p-8 md:p-12 rounded-[3rem] bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 shadow-2xl text-white overflow-hidden perspective-1000">
             {/* Background Effects */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                 <div className="w-32 h-32 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center shadow-inner transform rotate-3 border-4 border-white/30">
                     <span className="text-5xl font-bold">Aa</span>
                </div>
                <div className="text-center md:text-left">
                    <div className="inline-flex items-center gap-2 mb-3 bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full border border-white/30">
                        <Sparkles size={16} className="text-yellow-300" />
                        <span className="text-sm font-bold tracking-wider">Niveau 1</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black font-aref mb-4 leading-tight">{resource.title}</h2>
                    <p className="text-white/90 text-xl font-medium max-w-2xl">
                        Une aventure amusante pour apprendre le français
                    </p>
                </div>
            </div>
        </div>
      </div>

       {/* Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {sections.map((section) => (
            <div key={section.id} className="group relative h-[280px] cursor-pointer perspective-1000">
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
                            w-20 h-20 rounded-2xl ${section.color} text-white mb-6
                            flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300
                        `}>
                            <section.icon size={40} />
                        </div>

                        <h3 className="text-xl font-black text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">
                            {section.title}
                        </h3>
                        
                        <p className="text-slate-500 font-medium text-sm leading-relaxed">
                            {section.description}
                        </p>

                         <div className={`mt-auto pt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0`}>
                            <span className={`text-sm font-bold ${section.color.replace('bg-', 'text-')} flex items-center gap-1`}>
                                Ouvrir <ArrowRight size={14} />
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
