




import React, { useState } from 'react';
import { TEACHER_SPACE_ITEMS } from '../constants';
import { TeacherSpaceCard } from './TeacherSpaceCard';
import { ArrowRight, GraduationCap, Calendar, Clock, Layout, BookOpen, Presentation, CalendarClock, BrainCircuit, LayoutList, ClipboardCheck, BookOpenCheck, FileCheck, Files, FileText, HeartHandshake, Users, Table2, UserX, Palmtree, LifeBuoy, FileDown, FolderOpen, Mic } from 'lucide-react';

interface TeacherSpaceViewProps {
  onBack: () => void;
}

export const TeacherSpaceView: React.FC<TeacherSpaceViewProps> = ({ onBack }) => {
  const [activeSection, setActiveSection] = useState<'main' | 'time_uses' | 'schemes_schedules' | 'exams_assessments' | 'educational_documents' | 'mind_maps' | 'exams_continuous' | 'exams_diagnostic' | 'exams_explicit' | 'institutional_support'>('main');

  const handleCardClick = (id: number) => {
    // ID 5 corresponds to "استعمالات الزمن"
    if (id === 5) {
      setActiveSection('time_uses');
    } 
    // ID 1 corresponds to "خطاطات وتوازيع"
    else if (id === 1) {
      setActiveSection('schemes_schedules');
    }
    // ID 2 corresponds to "فروض ومراقبة مستمرة"
    else if (id === 2) {
      setActiveSection('exams_assessments');
    }
    // ID 4 corresponds to "وثائق تربوية"
    else if (id === 4) {
      setActiveSection('educational_documents');
    }
    // ID 3 corresponds to "الدعم المؤسساتي"
    else if (id === 3) {
      setActiveSection('institutional_support');
    }
    else {
      console.log(`Clicked item ${id}`);
    }
  };

  const handleExamTypeClick = (id: number) => {
    if (id === 1) setActiveSection('exams_continuous');
    if (id === 2) setActiveSection('exams_diagnostic');
    if (id === 3) setActiveSection('exams_explicit');
  };

  // Sub-items for Time Uses
  const timeTableItems = [
    {
      id: 1,
      title: "استعمالات الزمن: التعلمات الأساس",
      icon: BookOpen,
      colorClass: "bg-indigo-600",
      sideColor: "#4338ca",
      description: "توزيع الحصص للمواد الأساسية (اللغات، الرياضيات، العلوم)"
    },
    {
      id: 2,
      title: "استعمالات الزمن: التعليم الصريح",
      icon: Presentation,
      colorClass: "bg-emerald-600",
      sideColor: "#047857",
      description: "برمجة حصص التعليم الصريح والممارسات الصفية الناجعة"
    }
  ];

  // Sub-items for Schemes and Schedules (Item 1)
  const schemesItems = [
    {
      id: 1,
      title: "خطاطات ذهنية",
      icon: BrainCircuit,
      colorClass: "bg-violet-600",
      sideColor: "#7c3aed",
      description: "تلخيص الدروس والمفاهيم عبر خطاطات ذهنية تفاعلية"
    },
    {
      id: 2,
      title: "توازيع الوحدات",
      icon: LayoutList,
      colorClass: "bg-blue-600",
      sideColor: "#2563eb",
      description: "التخطيط المرحلي والسنوي للوحدات الدراسية"
    }
  ];

  // Sub-items for Exams and Assessments (Item 2)
  const examsItems = [
    {
      id: 1,
      title: "المراقبة المستمرة",
      icon: FileCheck,
      colorClass: "bg-rose-600",
      sideColor: "#be123c",
      description: "فروض ونماذج المراقبة المستمرة لجميع المستويات"
    },
    {
      id: 2,
      title: "روائز التعلمات الأساس",
      icon: BookOpenCheck,
      colorClass: "bg-amber-600",
      sideColor: "#b45309",
      description: "تقويمات تشخيصية وتكوينية للمواد الأساسية"
    },
    {
      id: 3,
      title: "روائز التعليم الصريح",
      icon: Presentation,
      colorClass: "bg-cyan-600",
      sideColor: "#0891b2",
      description: "أدوات قياس وتقويم حصص التعليم الصريح"
    }
  ];

  // Sub-items for Educational Documents (Item 4)
  const documentsItems = [
    {
      id: 1,
      title: "جداول الدراسة",
      icon: Table2,
      colorClass: "bg-blue-600",
      sideColor: "#2563eb",
      description: "جداول الحصص الدراسية ولوائح التنظيم التربوي"
    },
    {
      id: 2,
      title: "سجلات الغياب",
      icon: UserX,
      colorClass: "bg-red-600",
      sideColor: "#dc2626",
      description: "مطبوعات وسجلات تتبع المواظبة والغياب اليومي"
    },
    {
      id: 3,
      title: "لائحة العطل",
      icon: Palmtree,
      colorClass: "bg-teal-600",
      sideColor: "#0d9488",
      description: "الجدولة الزمنية للعطل المدرسية والأعياد الوطنية"
    },
    {
      id: 4,
      title: "تقارير",
      icon: FileText,
      colorClass: "bg-slate-600",
      sideColor: "#475569",
      description: "نماذج التقارير الدورية والسنوية وتقارير المجالس"
    },
    {
      id: 5,
      title: "سجل الطلاقة",
      icon: Mic,
      colorClass: "bg-orange-600",
      sideColor: "#ea580c",
      description: "شبكات مسك نقط الطلاقة وتتبع الأداء القرائي"
    },
    {
      id: 6,
      title: "التعاون المدرسي",
      icon: Users,
      colorClass: "bg-fuchsia-600",
      sideColor: "#c026d3",
      description: "أنشطة ووثائق جمعية دعم مدرسة النجاح والتعاونية"
    }
  ];

  // Helper function to render Levels Grid for Exams
  const renderExamLevelsView = (title: string, icon: any, headerColor: string, headerIconBg: string) => {
    const levels = [
        { id: 1, title: "المستوى الأول", color: "bg-cyan-500", side: "#0891b2" },
        { id: 2, title: "المستوى الثاني", color: "bg-sky-500", side: "#0369a1" },
        { id: 3, title: "المستوى الثالث", color: "bg-blue-500", side: "#1d4ed8" },
        { id: 4, title: "المستوى الرابع", color: "bg-indigo-500", side: "#4338ca" },
        { id: 5, title: "المستوى الخامس", color: "bg-violet-500", side: "#7c3aed" },
        { id: 6, title: "المستوى السادس", color: "bg-rose-500", side: "#be123c" },
    ];

    const Icon = icon;

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-10">
            {/* Header */}
            <div className="mb-12 flex items-center justify-between">
            <div>
                <button 
                onClick={() => setActiveSection('exams_assessments')}
                className={`mb-4 flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors font-bold text-sm bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 w-fit`}
                >
                <ArrowRight size={18} />
                <span>العودة للفروض</span>
                </button>
                <h2 className="text-4xl font-black text-slate-900 flex items-center gap-3">
                <span className={`p-3 rounded-xl ${headerColor} text-white shadow-xl`}>
                    <Icon size={32} />
                </span>
                {title}
                </h2>
                <p className="text-slate-500 mt-3 font-medium text-lg md:mr-20">
                    اختر المستوى الدراسي لتحميل الموارد المتاحة
                </p>
            </div>
            </div>

            {/* Grid of 6 Levels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 pb-24 px-4 max-w-6xl mx-auto">
            {levels.map((level) => (
                <div 
                key={level.id}
                className="group relative w-full h-[240px] cursor-pointer perspective-1000"
                >
                <div className="relative w-full h-full transform transition-transform duration-200 ease-out group-hover:-translate-y-2 group-hover:rotate-x-1">
                    
                    {/* Side/Depth */}
                    <div 
                    className="absolute inset-x-0 top-full h-4 rounded-b-3xl origin-top transform"
                    style={{ backgroundColor: level.side }}
                    ></div>
                    
                    {/* Shadow */}
                    <div className={`absolute -bottom-10 inset-x-8 h-8 bg-slate-900/10 blur-xl rounded-full transition-all duration-200 group-hover:scale-105`} />

                    {/* Card Content */}
                    <div className={`
                    relative h-full w-full rounded-3xl overflow-hidden
                    ${level.color}
                    shadow-lg border-t border-white/20
                    flex flex-col items-center justify-center p-8 text-center
                    `}>
                    {/* Texture */}
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay pointer-events-none"></div>
                    
                    {/* Decorative Elements */}
                    <div className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-full blur-xl"></div>
                    <div className="absolute bottom-4 left-4 w-24 h-24 bg-black/10 rounded-full blur-2xl"></div>

                    <div className="relative z-10 flex flex-col items-center gap-4">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-xl border border-white/30 group-hover:scale-110 transition-transform duration-300">
                        <span className="text-3xl font-black text-white">{level.id}</span>
                        </div>

                        <div>
                        <h3 className="text-2xl font-black text-white drop-shadow-md">
                            {level.title}
                        </h3>
                        </div>

                        <button className="mt-4 bg-white/20 backdrop-blur-sm border border-white/40 text-white px-6 py-2 rounded-full font-bold text-xs shadow-lg hover:bg-white hover:text-slate-900 transition-all flex items-center gap-2">
                        <FileDown size={14} />
                        <span>تحميل النماذج</span>
                        </button>
                    </div>
                    </div>
                </div>
                </div>
            ))}
            </div>
        </div>
    );
  };

  // Render Time Uses Sub-View
  if (activeSection === 'time_uses') {
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-10">
        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          <div>
            <button 
              onClick={() => setActiveSection('main')}
              className="mb-4 flex items-center gap-2 text-slate-500 hover:text-cyan-600 transition-colors font-bold text-sm bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 w-fit"
            >
              <ArrowRight size={18} />
              <span>العودة لفضاء الأستاذ</span>
            </button>
            <h2 className="text-4xl font-black text-slate-900 flex items-center gap-3">
              <span className="p-3 rounded-xl bg-cyan-600 text-white shadow-xl">
                <CalendarClock size={32} />
              </span>
              استعمالات الزمن
            </h2>
            <p className="text-slate-500 mt-3 font-medium text-lg md:mr-20">
               نماذج وتوازيع زمنية مكيفة حسب الصيغ المعتمدة
            </p>
          </div>
        </div>

        {/* Grid of Time Table Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-24 px-4 max-w-5xl mx-auto">
          {timeTableItems.map((item) => (
            <div 
              key={item.id}
              className="group relative w-full h-[280px] cursor-pointer perspective-1000"
            >
              <div className="relative w-full h-full transform transition-transform duration-200 ease-out group-hover:-translate-y-2 group-hover:rotate-x-1">
                
                {/* Side/Depth */}
                <div 
                  className="absolute inset-x-0 top-full h-4 rounded-b-3xl origin-top transform"
                  style={{ backgroundColor: item.sideColor }}
                ></div>
                
                {/* Shadow */}
                <div className={`absolute -bottom-10 inset-x-8 h-8 bg-slate-900/10 blur-xl rounded-full transition-all duration-200 group-hover:scale-105`} />

                {/* Card Content */}
                <div className={`
                  relative h-full w-full rounded-3xl overflow-hidden
                  ${item.colorClass}
                  shadow-lg border-t border-white/20
                  flex flex-col items-center justify-center p-8 text-center
                `}>
                  {/* Texture */}
                  <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay pointer-events-none"></div>
                  
                  {/* Decorative Blobs */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full blur-2xl"></div>

                  <div className="relative z-10 flex flex-col items-center gap-6">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-xl border border-white/30 group-hover:scale-110 transition-transform duration-300">
                      <item.icon size={40} className="text-white" />
                    </div>

                    <div>
                      <h3 className="text-2xl font-black text-white drop-shadow-md mb-2">
                        {item.title}
                      </h3>
                      <p className="text-white/90 font-medium text-sm leading-relaxed max-w-[80%] mx-auto">
                        {item.description}
                      </p>
                    </div>

                    <button className="mt-2 bg-white text-slate-900 px-6 py-2.5 rounded-full font-bold text-sm shadow-lg hover:bg-slate-50 transition-colors flex items-center gap-2">
                      <Calendar size={16} />
                      <span>عرض النماذج</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Render Mind Maps Levels View
  if (activeSection === 'mind_maps') {
    const levels = [
      { id: 1, title: "المستوى الأول", color: "bg-cyan-500", side: "#0891b2" },
      { id: 2, title: "المستوى الثاني", color: "bg-sky-500", side: "#0369a1" },
      { id: 3, title: "المستوى الثالث", color: "bg-blue-500", side: "#1d4ed8" },
      { id: 4, title: "المستوى الرابع", color: "bg-indigo-500", side: "#4338ca" },
      { id: 5, title: "المستوى الخامس", color: "bg-violet-500", side: "#7c3aed" },
      { id: 6, title: "المستوى السادس", color: "bg-rose-500", side: "#be123c" },
    ];

    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-10">
        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          <div>
            <button 
              onClick={() => setActiveSection('schemes_schedules')}
              className="mb-4 flex items-center gap-2 text-slate-500 hover:text-violet-600 transition-colors font-bold text-sm bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 w-fit"
            >
              <ArrowRight size={18} />
              <span>العودة للخطاطات</span>
            </button>
            <h2 className="text-4xl font-black text-slate-900 flex items-center gap-3">
              <span className="p-3 rounded-xl bg-violet-600 text-white shadow-xl">
                <BrainCircuit size={32} />
              </span>
              الخطاطات الذهنية
            </h2>
            <p className="text-slate-500 mt-3 font-medium text-lg md:mr-20">
               اختر المستوى الدراسي لاستعراض الخطاطات المتاحة
            </p>
          </div>
        </div>

        {/* Grid of 6 Levels (3D Boxes) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 pb-24 px-4 max-w-6xl mx-auto">
          {levels.map((level) => (
            <div 
              key={level.id}
              className="group relative w-full h-[240px] cursor-pointer perspective-1000"
            >
              <div className="relative w-full h-full transform transition-transform duration-200 ease-out group-hover:-translate-y-2 group-hover:rotate-x-1">
                
                {/* Side/Depth */}
                <div 
                  className="absolute inset-x-0 top-full h-4 rounded-b-3xl origin-top transform"
                  style={{ backgroundColor: level.side }}
                ></div>
                
                {/* Shadow */}
                <div className={`absolute -bottom-10 inset-x-8 h-8 bg-slate-900/10 blur-xl rounded-full transition-all duration-200 group-hover:scale-105`} />

                {/* Card Content */}
                <div className={`
                  relative h-full w-full rounded-3xl overflow-hidden
                  ${level.color}
                  shadow-lg border-t border-white/20
                  flex flex-col items-center justify-center p-8 text-center
                `}>
                  {/* Texture */}
                  <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay pointer-events-none"></div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-full blur-xl"></div>
                  <div className="absolute bottom-4 left-4 w-24 h-24 bg-black/10 rounded-full blur-2xl"></div>

                  <div className="relative z-10 flex flex-col items-center gap-4">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-xl border border-white/30 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-3xl font-black text-white">{level.id}</span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-black text-white drop-shadow-md">
                        {level.title}
                      </h3>
                    </div>

                    <button className="mt-4 bg-white/20 backdrop-blur-sm border border-white/40 text-white px-6 py-2 rounded-full font-bold text-xs shadow-lg hover:bg-white hover:text-slate-900 transition-all flex items-center gap-2">
                      <Layout size={14} />
                      <span>تصفح الخطاطات</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Render Schemes & Schedules Sub-View
  if (activeSection === 'schemes_schedules') {
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-10">
        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          <div>
            <button 
              onClick={() => setActiveSection('main')}
              className="mb-4 flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors font-bold text-sm bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 w-fit"
            >
              <ArrowRight size={18} />
              <span>العودة لفضاء الأستاذ</span>
            </button>
            <h2 className="text-4xl font-black text-slate-900 flex items-center gap-3">
              <span className="p-3 rounded-xl bg-indigo-600 text-white shadow-xl">
                <LayoutList size={32} />
              </span>
              خطاطات وتوازيع
            </h2>
            <p className="text-slate-500 mt-3 font-medium text-lg md:mr-20">
               وثائق تربوية لتنظيم وتخطيط العملية التعليمية
            </p>
          </div>
        </div>

        {/* Grid of Schemes Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-24 px-4 max-w-5xl mx-auto">
          {schemesItems.map((item) => (
            <div 
              key={item.id}
              onClick={() => item.id === 1 ? setActiveSection('mind_maps') : null}
              className="group relative w-full h-[280px] cursor-pointer perspective-1000"
            >
              <div className="relative w-full h-full transform transition-transform duration-200 ease-out group-hover:-translate-y-2 group-hover:rotate-x-1">
                
                {/* Side/Depth */}
                <div 
                  className="absolute inset-x-0 top-full h-4 rounded-b-3xl origin-top transform"
                  style={{ backgroundColor: item.sideColor }}
                ></div>
                
                {/* Shadow */}
                <div className={`absolute -bottom-10 inset-x-8 h-8 bg-slate-900/10 blur-xl rounded-full transition-all duration-200 group-hover:scale-105`} />

                {/* Card Content */}
                <div className={`
                  relative h-full w-full rounded-3xl overflow-hidden
                  ${item.colorClass}
                  shadow-lg border-t border-white/20
                  flex flex-col items-center justify-center p-8 text-center
                `}>
                  {/* Texture */}
                  <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay pointer-events-none"></div>
                  
                  {/* Decorative Blobs */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full blur-2xl"></div>

                  <div className="relative z-10 flex flex-col items-center gap-6">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-xl border border-white/30 group-hover:scale-110 transition-transform duration-300">
                      <item.icon size={40} className="text-white" />
                    </div>

                    <div>
                      <h3 className="text-2xl font-black text-white drop-shadow-md mb-2">
                        {item.title}
                      </h3>
                      <p className="text-white/90 font-medium text-sm leading-relaxed max-w-[80%] mx-auto">
                        {item.description}
                      </p>
                    </div>

                    <button className="mt-2 bg-white text-slate-900 px-6 py-2.5 rounded-full font-bold text-sm shadow-lg hover:bg-slate-50 transition-colors flex items-center gap-2">
                      <Layout size={16} />
                      <span>{item.id === 1 ? 'عرض المستويات' : 'استعراض الملفات'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --- Render Levels View for Exams Sub-sections ---
  if (activeSection === 'exams_continuous') {
    return renderExamLevelsView("المراقبة المستمرة", FileCheck, "bg-rose-600", "bg-rose-600");
  }
  if (activeSection === 'exams_diagnostic') {
    return renderExamLevelsView("روائز التعلمات الأساس", BookOpenCheck, "bg-amber-600", "bg-amber-600");
  }
  if (activeSection === 'exams_explicit') {
    return renderExamLevelsView("روائز التعليم الصريح", Presentation, "bg-cyan-600", "bg-cyan-600");
  }

  // Render Institutional Support View
  if (activeSection === 'institutional_support') {
     const supportLevels = [
        { id: 3, title: "المستوى الثالث", color: "bg-blue-500", side: "#1d4ed8", url: "https://drive.google.com/drive/folders/1eezqMuGqHd10VuvyqanuCoUxAlQz3y-6?usp=drive_link" },
        { id: 4, title: "المستوى الرابع", color: "bg-indigo-500", side: "#4338ca", url: "https://drive.google.com/drive/folders/1NjYCO7qdVXwFZTxY1rc6O6OlMggcHkIT?usp=drive_link" },
        { id: 5, title: "المستوى الخامس", color: "bg-violet-500", side: "#7c3aed", url: "https://drive.google.com/drive/folders/1j8CUd2ai2PG2LlKlDRMXKDIFQoIgi0vM?usp=drive_link" },
        { id: 6, title: "المستوى السادس", color: "bg-rose-500", side: "#be123c", url: "https://drive.google.com/drive/folders/1LrMD4NJPiZ82IHMQEdSEMz2VfcX_C4zj?usp=drive_link" },
     ];

     const handleOpenSupport = (url: string) => {
         window.open(url, "_blank");
     };

     return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-10">
            {/* Header */}
            <div className="mb-12 flex items-center justify-between">
            <div>
                <button 
                onClick={() => setActiveSection('main')}
                className="mb-4 flex items-center gap-2 text-slate-500 hover:text-emerald-600 transition-colors font-bold text-sm bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 w-fit"
                >
                <ArrowRight size={18} />
                <span>العودة لفضاء الأستاذ</span>
                </button>
                <h2 className="text-4xl font-black text-slate-900 flex items-center gap-3">
                <span className="p-3 rounded-xl bg-emerald-600 text-white shadow-xl">
                    <LifeBuoy size={32} />
                </span>
                الدعم المؤسساتي
                </h2>
                <p className="text-slate-500 mt-3 font-medium text-lg md:mr-20">
                    أنشطة الدعم والمعالجة للمستويات من الثالث إلى السادس
                </p>
            </div>
            </div>

            {/* Grid of Levels (3-6) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-24 px-4 max-w-7xl mx-auto">
            {supportLevels.map((level) => (
                <div 
                key={level.id}
                onClick={() => handleOpenSupport(level.url)}
                className="group relative w-full h-[260px] cursor-pointer perspective-1000"
                >
                <div className="relative w-full h-full transform transition-transform duration-200 ease-out group-hover:-translate-y-2 group-hover:rotate-x-1">
                    
                    {/* Side/Depth */}
                    <div 
                    className="absolute inset-x-0 top-full h-4 rounded-b-3xl origin-top transform"
                    style={{ backgroundColor: level.side }}
                    ></div>
                    
                    {/* Shadow */}
                    <div className={`absolute -bottom-10 inset-x-8 h-8 bg-slate-900/10 blur-xl rounded-full transition-all duration-200 group-hover:scale-105`} />

                    {/* Card Content */}
                    <div className={`
                    relative h-full w-full rounded-3xl overflow-hidden
                    ${level.color}
                    shadow-lg border-t border-white/20
                    flex flex-col items-center justify-center p-8 text-center
                    `}>
                    {/* Texture */}
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay pointer-events-none"></div>
                    
                    {/* Decorative Elements */}
                    <div className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-full blur-xl"></div>
                    <div className="absolute bottom-4 left-4 w-24 h-24 bg-black/10 rounded-full blur-2xl"></div>

                    <div className="relative z-10 flex flex-col items-center gap-4">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-xl border border-white/30 group-hover:scale-110 transition-transform duration-300">
                        <span className="text-3xl font-black text-white">{level.id}</span>
                        </div>

                        <div>
                        <h3 className="text-2xl font-black text-white drop-shadow-md">
                            {level.title}
                        </h3>
                        </div>

                        <button className="mt-4 bg-white/20 backdrop-blur-sm border border-white/40 text-white px-6 py-2 rounded-full font-bold text-xs shadow-lg hover:bg-white hover:text-slate-900 transition-all flex items-center gap-2">
                        <FolderOpen size={14} />
                        <span>فتح المحتوى</span>
                        </button>
                    </div>
                    </div>
                </div>
                </div>
            ))}
            </div>
        </div>
     );
  }

  // Render Exams & Assessments Sub-View
  if (activeSection === 'exams_assessments') {
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-10">
        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          <div>
            <button 
              onClick={() => setActiveSection('main')}
              className="mb-4 flex items-center gap-2 text-slate-500 hover:text-rose-600 transition-colors font-bold text-sm bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 w-fit"
            >
              <ArrowRight size={18} />
              <span>العودة لفضاء الأستاذ</span>
            </button>
            <h2 className="text-4xl font-black text-slate-900 flex items-center gap-3">
              <span className="p-3 rounded-xl bg-rose-600 text-white shadow-xl">
                <ClipboardCheck size={32} />
              </span>
              فروض ومراقبة مستمرة
            </h2>
            <p className="text-slate-500 mt-3 font-medium text-lg md:mr-20">
               أدوات التقويم والقياس وتتبع التحصيل الدراسي
            </p>
          </div>
        </div>

        {/* Grid of Exams Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-24 px-4">
          {examsItems.map((item) => (
            <div 
              key={item.id}
              onClick={() => handleExamTypeClick(item.id)}
              className="group relative w-full h-[280px] cursor-pointer perspective-1000"
            >
              <div className="relative w-full h-full transform transition-transform duration-200 ease-out group-hover:-translate-y-2 group-hover:rotate-x-1">
                
                {/* Side/Depth */}
                <div 
                  className="absolute inset-x-0 top-full h-4 rounded-b-3xl origin-top transform"
                  style={{ backgroundColor: item.sideColor }}
                ></div>
                
                {/* Shadow */}
                <div className={`absolute -bottom-10 inset-x-8 h-8 bg-slate-900/10 blur-xl rounded-full transition-all duration-200 group-hover:scale-105`} />

                {/* Card Content */}
                <div className={`
                  relative h-full w-full rounded-3xl overflow-hidden
                  ${item.colorClass}
                  shadow-lg border-t border-white/20
                  flex flex-col items-center justify-center p-8 text-center
                `}>
                  {/* Texture */}
                  <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay pointer-events-none"></div>
                  
                  {/* Decorative Blobs */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full blur-2xl"></div>

                  <div className="relative z-10 flex flex-col items-center gap-6">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-xl border border-white/30 group-hover:scale-110 transition-transform duration-300">
                      <item.icon size={40} className="text-white" />
                    </div>

                    <div>
                      <h3 className="text-2xl font-black text-white drop-shadow-md mb-2">
                        {item.title}
                      </h3>
                      <p className="text-white/90 font-medium text-sm leading-relaxed mx-auto">
                        {item.description}
                      </p>
                    </div>

                    <button className="mt-auto bg-white text-slate-900 px-6 py-2.5 rounded-full font-bold text-sm shadow-lg hover:bg-slate-50 transition-colors flex items-center gap-2">
                      <FolderOpen size={16} />
                      <span>اختيار المستوى</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Render Educational Documents Sub-View
  if (activeSection === 'educational_documents') {
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-10">
        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          <div>
            <button 
              onClick={() => setActiveSection('main')}
              className="mb-4 flex items-center gap-2 text-slate-500 hover:text-amber-600 transition-colors font-bold text-sm bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 w-fit"
            >
              <ArrowRight size={18} />
              <span>العودة لفضاء الأستاذ</span>
            </button>
            <h2 className="text-4xl font-black text-slate-900 flex items-center gap-3">
              <span className="p-3 rounded-xl bg-amber-600 text-white shadow-xl">
                <Files size={32} />
              </span>
              وثائق تربوية
            </h2>
            <p className="text-slate-500 mt-3 font-medium text-lg md:mr-20">
               الوثائق الرسمية والسجلات التنظيمية للحياة المدرسية
            </p>
          </div>
        </div>

        {/* Grid of Educational Documents Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-24 px-4">
          {documentsItems.map((item) => (
            <div 
              key={item.id}
              className="group relative w-full h-[280px] cursor-pointer perspective-1000"
            >
              <div className="relative w-full h-full transform transition-transform duration-200 ease-out group-hover:-translate-y-2 group-hover:rotate-x-1">
                
                {/* Side/Depth */}
                <div 
                  className="absolute inset-x-0 top-full h-4 rounded-b-3xl origin-top transform"
                  style={{ backgroundColor: item.sideColor }}
                ></div>
                
                {/* Shadow */}
                <div className={`absolute -bottom-10 inset-x-8 h-8 bg-slate-900/10 blur-xl rounded-full transition-all duration-200 group-hover:scale-105`} />

                {/* Card Content */}
                <div className={`
                  relative h-full w-full rounded-3xl overflow-hidden
                  ${item.colorClass}
                  shadow-lg border-t border-white/20
                  flex flex-col items-center justify-center p-8 text-center
                `}>
                  {/* Texture */}
                  <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay pointer-events-none"></div>
                  
                  {/* Decorative Blobs */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full blur-2xl"></div>

                  <div className="relative z-10 flex flex-col items-center gap-6">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-xl border border-white/30 group-hover:scale-110 transition-transform duration-300">
                      <item.icon size={40} className="text-white" />
                    </div>

                    <div>
                      <h3 className="text-2xl font-black text-white drop-shadow-md mb-2">
                        {item.title}
                      </h3>
                      <p className="text-white/90 font-medium text-sm leading-relaxed mx-auto">
                        {item.description}
                      </p>
                    </div>

                    <button className="mt-auto bg-white text-slate-900 px-6 py-2.5 rounded-full font-bold text-sm shadow-lg hover:bg-slate-50 transition-colors flex items-center gap-2">
                      <Files size={16} />
                      <span>عرض الوثائق</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Render Main Teacher Space View
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-10">
      {/* Header */}
      <div className="mb-12 flex items-center justify-between">
        <div>
           <button 
            onClick={onBack}
            className="mb-4 flex items-center gap-2 text-slate-500 hover:text-cyan-600 transition-colors font-bold text-sm"
          >
            <ArrowRight size={18} />
            <span>العودة للرئيسية</span>
          </button>
          <h2 className="text-4xl font-black text-slate-900 flex items-center gap-3">
            <span className="p-3 rounded-xl bg-slate-900 text-white shadow-xl">
              <GraduationCap size={32} />
            </span>
            فضاء الأستاذ
          </h2>
          <p className="text-slate-500 mt-3 font-medium text-lg md:mr-20">
             كل ما يحتاجه الأستاذ من وثائق وموارد تعليمية وتنظيمية في مكان واحد
          </p>
        </div>
      </div>

      {/* Grid of Teacher Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 pb-24 px-4">
        {TEACHER_SPACE_ITEMS.map((item) => (
          <TeacherSpaceCard 
            key={item.id} 
            data={item} 
            onClick={() => handleCardClick(item.id)}
          />
        ))}
      </div>
    </div>
  );
};