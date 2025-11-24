
import React, { useState } from 'react';
import { LEVELS, BOOK_MODULES } from './constants';
import { LevelData, SubjectData, ResourceData, ModuleData } from './types';
import { LevelCard } from './components/LevelCard';
import { LevelView } from './components/LevelView';
import { ResourceView } from './components/ResourceView';
import { BookView } from './components/BookView';
import { ModuleView } from './components/ModuleView';
import { TeacherSpaceView } from './components/TeacherSpaceView';
import { LifeSkillsView } from './components/LifeSkillsView';
import { ScientificUnitView } from './components/ScientificUnitView';
import { SocialUnitView } from './components/SocialUnitView';
import { ArtUnitView } from './components/ArtUnitView';
import { DiverseResourcesView } from './components/DiverseResourcesView';
import { ArabicWorldView } from './components/ArabicWorldView';
import { FrenchLevelOneView } from './components/FrenchLevelOneView';
import { MathMasterView } from './components/MathMasterView';
import { Database, Search, Monitor, Smartphone, Wifi, Binary, Cpu, CloudLightning, Globe, Sparkles, Zap, ChevronDown, MousePointer2, Home, GraduationCap, Megaphone } from 'lucide-react';

const App: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<LevelData | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<SubjectData | null>(null);
  const [selectedResource, setSelectedResource] = useState<ResourceData | null>(null);
  const [selectedModule, setSelectedModule] = useState<ModuleData | null>(null);
  const [showTeacherSpace, setShowTeacherSpace] = useState<boolean>(false);

  const handleLevelClick = (level: LevelData) => {
    setSelectedLevel(level);
    setSelectedSubject(null); 
    setSelectedResource(null);
    setSelectedModule(null);
    setShowTeacherSpace(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubjectClick = (subject: SubjectData) => {
    setSelectedSubject(subject);
    setSelectedResource(null);
    setSelectedModule(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResourceClick = (resource: ResourceData) => {
    // Special case for Arabic World Level 1 (ID 201), French Level 1 (ID 131), Math Master (ID 141)
    // AND NEW: Arabic Level 2 resources (IDs 202, 203, 204 etc where Subject is 2 and Level is 2)
    if (resource.id === 201 || resource.id === 131 || resource.id === 141 || (resource.subjectId === 2 && resource.levelId === 2)) {
       setSelectedResource(resource);
       setSelectedModule(null);
       window.scrollTo({ top: 0, behavior: 'smooth' });
       return;
    }

    // Check if there are modules defined for this resource
    const hasModules = BOOK_MODULES.some(m => m.resourceId === resource.id);

    if (hasModules) {
        setSelectedResource(resource);
        setSelectedModule(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleModuleClick = (module: ModuleData) => {
      setSelectedModule(module);
      window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTeacherSpaceClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowTeacherSpace(true);
    setSelectedLevel(null);
    setSelectedSubject(null);
    setSelectedResource(null);
    setSelectedModule(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToLevel = () => {
    setSelectedSubject(null);
    setSelectedResource(null);
    setSelectedModule(null);
  };

  const handleBackToHome = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setSelectedLevel(null);
    setSelectedSubject(null);
    setSelectedResource(null);
    setSelectedModule(null);
    setShowTeacherSpace(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToResources = () => {
      setSelectedResource(null);
      setSelectedModule(null);
  };

  const handleBackToBook = () => {
      setSelectedModule(null);
  };

  // Helper to determine if we should use the special Scientific View
  // We check resource IDs to know if it belongs to a Science book that uses the special view.
  const isScientificView = selectedModule && (
     // Level 1 Science Books
     selectedModule.resourceId === 901 || 
     selectedModule.resourceId === 902 || 
     selectedModule.resourceId === 903 || 
     selectedModule.resourceId === 904 || 
     // Level 1 Life Skills
     selectedModule.resourceId === 501 ||
     // Level 2 Science Books
     selectedModule.resourceId === 921 || 
     selectedModule.resourceId === 922 || 
     // Level 3 Science Books
     selectedModule.resourceId === 931 || 
     selectedModule.resourceId === 932 ||
     // Level 4 Science Books
     selectedModule.resourceId === 941 ||
     selectedModule.resourceId === 942 ||
     // Level 5 Science Books
     selectedModule.resourceId === 951 ||
     selectedModule.resourceId === 952 ||
     selectedModule.resourceId === 953 ||
     // Level 6 Science Books
     selectedModule.resourceId === 961 ||
     selectedModule.resourceId === 962 ||
     selectedModule.resourceId === 963
  );

  // Helper for Level 4, 5 & 6 Social Studies
  const isSocialStudies = 
      (
        selectedResource?.id === 841 || selectedResource?.id === 842 || 
        selectedResource?.id === 851 || selectedResource?.id === 852 ||
        selectedResource?.id === 861 || selectedResource?.id === 862
      ) && 
      selectedModule !== null;

  // Helper for Art Education (Subject ID 6)
  const isArtView = selectedSubject?.id === 6 && selectedModule !== null;

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-slate-800 font-cairo overflow-x-hidden selection:bg-cyan-200">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3 cursor-pointer" onClick={handleBackToHome}>
              <div className="bg-gradient-to-tr from-cyan-500 to-blue-600 p-2 rounded-xl shadow-lg">
                <Database className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-black text-slate-800 tracking-tight">الموارد الرقمية</h1>
                <p className="text-[10px] text-slate-500 font-bold -mt-1">للمرحلة الابتدائية</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
               <button 
                 onClick={handleBackToHome}
                 className={`text-sm font-bold transition-colors ${!selectedLevel && !showTeacherSpace ? 'text-cyan-600' : 'text-slate-500 hover:text-slate-800'}`}
               >
                 الرئيسية
               </button>
               <button 
                  onClick={handleTeacherSpaceClick}
                  className={`text-sm font-bold transition-colors ${showTeacherSpace ? 'text-cyan-600' : 'text-slate-500 hover:text-slate-800'}`}
               >
                 فضاء الأستاذ
               </button>
               <button className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg hover:bg-slate-800 transition-all flex items-center gap-2">
                 <Search size={16} />
                 <span>بحث</span>
               </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
        
        {/* VIEW: Teacher Space */}
        {showTeacherSpace && (
          <TeacherSpaceView onBack={handleBackToHome} />
        )}

        {/* VIEW: Level Selection (Home) */}
        {!selectedLevel && !showTeacherSpace && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* News Ticker */}
            <div className="w-full bg-slate-900/95 backdrop-blur-sm text-white p-1 rounded-2xl mb-8 flex items-center gap-4 overflow-hidden shadow-lg border border-slate-700/50 relative group mx-auto">
                <div className="shrink-0 bg-cyan-600 pl-4 pr-3 py-1.5 rounded-xl text-xs font-bold z-10 shadow-sm flex items-center gap-2 absolute right-1 top-1 bottom-1">
                    <Megaphone size={16} className="animate-bounce" />
                    <span>آخر المستجدات</span>
                </div>
                
                <div className="flex-1 overflow-hidden relative h-8 flex items-center mr-[130px] mask-gradient">
                     <div className="animate-marquee whitespace-nowrap flex flex-row-reverse items-center gap-12 text-sm font-medium text-slate-200">
                         {/* News Items */}
                        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>تم إضافة موارد جديدة للمستوى الأول والثاني</span>
                        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>تحديث شامل لقسم الرياضيات (احترف الرياضيات)</span>
                        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>موارد "Le Français - Niveau 1" متوفرة الآن</span>
                        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>فروض المرحلة الثالثة متاحة في فضاء الأستاذ</span>
                        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>تم إضافة خطاطات ذهنية جديدة للمستويات العليا</span>
                        
                        {/* Duplicate for Loop */}
                        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>تم إضافة موارد جديدة للمستوى الأول والثاني</span>
                        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>تحديث شامل لقسم الرياضيات (احترف الرياضيات)</span>
                        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>موارد "Le Français - Niveau 1" متوفرة الآن</span>
                        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>فروض المرحلة الثالثة متاحة في فضاء الأستاذ</span>
                        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>تم إضافة خطاطات ذهنية جديدة للمستويات العليا</span>
                     </div>
                </div>
                
                <style>{`
                  @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); } 
                  }
                  .animate-marquee {
                    animation: marquee 35s linear infinite;
                  }
                  .group:hover .animate-marquee {
                    animation-play-state: paused;
                  }
                  /* Fade mask for ticker */
                  .mask-gradient {
                    mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                    -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                  }
                `}</style>
            </div>

            {/* Hero Section - Image fills the frame */}
            <div className="relative mb-16 rounded-3xl bg-gradient-to-r from-slate-900 to-slate-800 overflow-hidden shadow-2xl perspective-1000">
              {/* Background Effects (Subtle) */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>
              
              {/* Image Container - Full Width */}
              <div className="relative z-10 w-full">
                  <img 
                    src="https://j.top4top.io/p_3612fj5x71.png" 
                    alt="منصة الموارد الرقمية" 
                    className="w-full h-auto object-cover min-h-[200px] block"
                    onError={(e) => {
                        // Fallback if image fails
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.parentElement!.innerHTML = `
                           <div class="text-center p-12">
                             <h2 class="text-4xl md:text-6xl font-black mb-6 leading-tight font-aref text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-500">
                               منصة الموارد الرقمية
                             </h2>
                             <p class="text-slate-300">يرجى إضافة رابط الصورة في الكود (App.tsx)</p>
                           </div>
                        `;
                    }}
                  />
              </div>
            </div>

            <div className="flex items-center justify-between mb-8">
               <h3 className="text-2xl font-black text-slate-800 flex items-center gap-2">
                 <span className="w-2 h-8 bg-cyan-500 rounded-full"></span>
                 اختر المستوى الدراسي
               </h3>
               <span className="text-sm font-bold text-slate-400">6 مستويات متاحة</span>
            </div>

            {/* Levels Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
              {LEVELS.map((level) => (
                <LevelCard 
                  key={level.id} 
                  data={level} 
                  onClick={() => handleLevelClick(level)}
                />
              ))}
            </div>
          </div>
        )}

        {/* VIEW: Level Details (Subjects) */}
        {selectedLevel && !selectedSubject && !showTeacherSpace && (
          <LevelView 
            level={selectedLevel} 
            onBack={handleBackToHome}
            onSubjectSelect={handleSubjectClick}
          />
        )}

        {/* VIEW: Resources List (Books) OR Custom Views */}
        {selectedLevel && selectedSubject && !selectedResource && !showTeacherSpace && (
           selectedSubject.id === 5 ? (
             <LifeSkillsView 
                level={selectedLevel} 
                onBack={handleBackToLevel} 
                onBookSelect={(resource) => handleResourceClick(resource)}
             />
           ) : selectedSubject.id === 7 ? (
             <DiverseResourcesView 
                level={selectedLevel}
                subject={selectedSubject}
                onBack={handleBackToLevel}
             />
           ) : (
            <ResourceView 
              level={selectedLevel} 
              subject={selectedSubject} 
              onBack={handleBackToLevel}
              onResourceSelect={handleResourceClick}
            />
           )
        )}

        {/* VIEW: Book Content (Modules/Units) */}
        {selectedLevel && selectedSubject && selectedResource && !selectedModule && !showTeacherSpace && (
           // Custom View for "Arabic World" (ID 201) and Arabic Level 2
           (selectedResource.id === 201 || (selectedResource.subjectId === 2 && selectedResource.levelId === 2)) ? (
             <ArabicWorldView 
                resource={selectedResource}
                onBack={handleBackToResources}
             />
           ) : selectedResource.id === 131 ? (
             <FrenchLevelOneView
                resource={selectedResource}
                onBack={handleBackToResources}
             />
           ) : selectedResource.id === 141 ? (
             <MathMasterView
                resource={selectedResource}
                onBack={handleBackToResources}
             />
           ) : (
             <BookView 
              resource={selectedResource}
              onBack={handleBackToResources}
              onModuleSelect={handleModuleClick}
            />
           )
        )}

        {/* VIEW: Module Content (Lessons) OR Special Views */}
        {selectedLevel && selectedSubject && selectedResource && selectedModule && !showTeacherSpace && (
          isScientificView ? (
            <ScientificUnitView 
               module={selectedModule}
               onBack={handleBackToBook}
            />
          ) : isSocialStudies ? (
            <SocialUnitView
               module={selectedModule}
               onBack={handleBackToBook}
               levelTitle={selectedResource.title}
            />
          ) : isArtView ? (
             <ArtUnitView 
                module={selectedModule}
                onBack={handleBackToBook}
             />
          ) : (
            <ModuleView 
              module={selectedModule}
              onBack={handleBackToBook}
            />
          )
        )}

      </main>

      {/* Mobile Bottom Navigation Bar - VISIBLE ON MOBILE */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-slate-200 md:hidden z-[100] px-4 py-3 flex items-center justify-around shadow-[0_-4px_20px_rgba(0,0,0,0.08)] safe-area-bottom">
        <button 
           onClick={handleBackToHome}
           className={`flex flex-col items-center gap-1 transition-all duration-300 ${!selectedLevel && !showTeacherSpace ? 'text-cyan-600 scale-105' : 'text-slate-400 hover:text-slate-600'}`}
        >
           <Home size={22} strokeWidth={!selectedLevel && !showTeacherSpace ? 2.5 : 2} />
           <span className="text-[10px] font-bold">الرئيسية</span>
        </button>

        <button 
           onClick={handleTeacherSpaceClick}
           className={`flex flex-col items-center gap-1 transition-all duration-300 ${showTeacherSpace ? 'text-cyan-600 scale-105' : 'text-slate-400 hover:text-slate-600'}`}
        >
           <GraduationCap size={22} strokeWidth={showTeacherSpace ? 2.5 : 2} />
           <span className="text-[10px] font-bold">فضاء الأستاذ</span>
        </button>

        <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-slate-600 transition-colors">
           <Search size={22} strokeWidth={2} />
           <span className="text-[10px] font-bold">بحث</span>
        </button>
      </div>
    </div>
  );
};

export default App;
