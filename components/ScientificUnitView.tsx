
import React from 'react';
import { ArrowRight, Wind, Utensils, HeartPulse, Download, Activity, Apple, Bed, Box, Scale, Thermometer, FlaskConical, Droplets, Filter, Magnet, Zap, Compass, Leaf, Sprout, PawPrint, Bug, Bird, Flower, Trees, SearchCheck, Flame, Sun, Lightbulb, Move, Anchor, MousePointerClick, RefreshCw, ClipboardCheck, Globe, Mountain, CloudSun, Sparkles, Ear, Fingerprint, Volume2, ShieldCheck, PlusCircle, Brain, Smile, Clock, PenTool, Music, Hammer, AudioLines, Eye, Footprints, Bone, CloudRain, Plug, GlassWater, Rabbit, HandHelping, Snowflake, Baby, Map, Users, Wallet, TrafficCone, HeartHandshake, Stethoscope, ZapOff, Battery, Moon, Star, PlayCircle, MousePointer2, FileText, Microscope } from 'lucide-react';
import { ModuleData } from '../types';

interface ScientificUnitViewProps {
  module: ModuleData;
  onBack: () => void;
}

// Simple helper icon for generic usage
const AlertIcon = ({ size }: { size: number }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
    </svg>
);

// Helper components specifically for icons needed that might not be imported or exist
const SchoolIcon = ({ size }: { size: number }) => <Box size={size} />; 
const SpeechBubbleIcon = ({ size }: { size: number }) => <Map size={size} />; 
const ScissorsIcon = ({ size }: { size: number }) => <PenTool size={size} />; 
const PhoneIcon = ({ size }: { size: number }) => <Map size={size} />; 
const ShowerIcon = ({ size }: { size: number }) => <Droplets size={size} />; 
const TrashIcon = ({ size }: { size: number }) => <Box size={size} />; 
const StoreIcon = ({ size }: { size: number }) => <Box size={size} />; 
const MonitorIcon = ({ size }: { size: number }) => <Zap size={size} />; 
const SmartphoneIcon = ({ size }: { size: number }) => <Zap size={size} />; 
const FlagIcon = ({ size }: { size: number }) => <Globe size={size} />; 

// Helper Component for the 3D Card (Represents a Lesson/Resource)
interface Lesson3DCardProps {
  title: string;
  Icon: any;
  colorTheme: string;
  borderColor: string;
  resourceType?: string; // New prop for digital resource type
  downloadUrl?: string; // New prop for download link
}

const Lesson3DCard: React.FC<Lesson3DCardProps> = ({ title, Icon, colorTheme, borderColor, resourceType, downloadUrl }) => {
    
    const handleClick = () => {
        if (downloadUrl) {
            window.open(downloadUrl, '_blank');
        }
    };

    return (
        <div onClick={handleClick} className={`group relative w-full h-full min-h-[180px] perspective-1000 ${downloadUrl ? 'cursor-pointer' : 'cursor-default'}`}>
            <div className="relative w-full h-full transform transition-transform duration-200 ease-out group-hover:-translate-y-2 group-hover:rotate-x-2">
                
                {/* Bottom Shadow */}
                <div className={`absolute -bottom-4 inset-x-4 h-4 opacity-20 blur-lg rounded-full transition-all duration-200 group-hover:scale-110 ${colorTheme.replace('bg-', 'bg-')}`} />

                {/* The 3D Card Body */}
                <div className={`
                    relative h-full w-full rounded-2xl overflow-hidden
                    bg-white border-b-4 ${borderColor}
                    shadow-md group-hover:shadow-xl
                    flex flex-col items-center justify-between p-5
                    transition-all duration-300
                `}>
                    {/* Resource Type Badge */}
                    {resourceType && (
                        <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-slate-50 border border-slate-100 shadow-sm text-[10px] font-bold text-slate-500 flex items-center gap-1 z-10">
                            {resourceType.includes('فيديو') ? <PlayCircle size={10} className="text-red-500" /> : 
                             resourceType.includes('تفاعلي') ? <MousePointer2 size={10} className="text-blue-500" /> : 
                             <FileText size={10} className="text-emerald-500" />}
                            <span>{resourceType}</span>
                        </div>
                    )}

                    {/* Top Icon */}
                    <div className={`
                        w-14 h-14 rounded-2xl ${colorTheme} text-white
                        flex items-center justify-center shadow-inner mb-3 mt-2
                        group-hover:scale-110 transition-transform
                    `}>
                        <Icon size={28} />
                    </div>

                    {/* Title */}
                    <h4 className="text-base font-bold text-slate-800 text-center leading-snug mb-3 line-clamp-3">
                        {title}
                    </h4>

                    {/* Action Button */}
                    <button className={`
                        w-full mt-auto py-2.5 rounded-xl
                        flex items-center justify-center gap-2
                        text-xs font-bold border 
                        transition-all duration-300 shadow-sm
                        ${downloadUrl 
                            ? 'bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white border-transparent hover:shadow-lg' 
                            : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100 hover:text-slate-700'
                        }
                    `}>
                        <Download size={14} className={downloadUrl ? "text-white" : "text-slate-400"} />
                        <span>{downloadUrl ? 'تحميل المورد' : 'معاينة الدرس'}</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

export const ScientificUnitView: React.FC<ScientificUnitViewProps> = ({ module, onBack }) => {

  // Determine Unit based on ID or Title
  let activeUnit = 1;
  if (module.title.includes("الثانية") || module.id === 9312 || module.id === 9322 || module.id === 9222 || module.id === 9212 || module.id === 9012 || module.id === 9022 || module.id === 9032 || module.id === 9042 || module.id === 5012 || module.id === 9412 || module.id === 9422 || module.id === 9612 || module.id === 9622 || module.id === 9632) {
    activeUnit = 2;
  } else if (module.title.includes("الثالثة") || module.id === 9313 || module.id === 9323 || module.id === 9223 || module.id === 9213 || module.id === 9013 || module.id === 9023 || module.id === 9033 || module.id === 9043 || module.id === 5013 || module.id === 9413 || module.id === 9423 || module.id === 9613 || module.id === 9623 || module.id === 9633) {
    activeUnit = 3;
  } else if (module.title.includes("الرابعة") || module.id === 9314 || module.id === 9324 || module.id === 9224 || module.id === 9214 || module.id === 9014 || module.id === 9024 || module.id === 9034 || module.id === 9044 || module.id === 5014 || module.id === 9414 || module.id === 9424 || module.id === 9614 || module.id === 9624 || module.id === 9634) {
    activeUnit = 4;
  } else if (module.title.includes("الخامسة") || module.id === 9315 || module.id === 9325 || module.id === 9225 || module.id === 9215 || module.id === 9015 || module.id === 9025 || module.id === 9035 || module.id === 9045 || module.id === 5015 || module.id === 9415 || module.id === 9425 || module.id === 9615 || module.id === 9625 || module.id === 9635) {
    activeUnit = 5;
  } else if (module.title.includes("السادسة") || module.id === 9316 || module.id === 9326 || module.id === 9226 || module.id === 9216 || module.id === 9016 || module.id === 9026 || module.id === 9036 || module.id === 9046 || module.id === 5016 || module.id === 9416 || module.id === 9426 || module.id === 9616 || module.id === 9626 || module.id === 9636) {
    activeUnit = 6;
  }

  // --- DATA FOR AL-MUNIR LEVEL 4 UNIT 1 ---
  const level4MunirUnit1 = [
      {
          title: "صحة الإنسان والتفاعل مع البيئة",
          icon: ShieldCheck,
          colorTheme: "bg-emerald-600",
          borderColor: "border-emerald-700",
          shadowColor: "shadow-emerald-200",
          lessons: [
               { id: 4, title: "أعراض مرض كوفيد 19 وطرق انتقاله", icon: Bug, downloadUrl: "https://docs.google.com/presentation/d/1FtySK4TvdN_3xtFCz3-R767QD-MahuUj/edit" },
               { id: 5, title: "طرق الوقاية من فيروس كورونا المستجد", icon: ShieldCheck },
               { id: 6, title: "التغذية المتوازنة والرياضة", icon: Apple },
               { id: 7, title: "تأثير الإنسان على البيئة", icon: Globe },
               { id: 8, title: "تأثير الأنشطة وبعض وسائل محاربة التلوث", icon: AlertIcon },
               { id: 9, title: "موضوع تكنولوجي", icon: PenTool },
          ]
      }
  ];

  // --- DATA FOR AL-MUNIR LEVEL 4 UNIT 2 ---
  const level4MunirUnit2 = [
      {
          title: "تصنيف المادة وخصائصها",
          icon: Box,
          colorTheme: "bg-blue-600",
          borderColor: "border-blue-700",
          shadowColor: "shadow-blue-200",
          lessons: [
               { id: 1, title: "المادة وخصائصها (1)", icon: Box },
               { id: 2, title: "المادة وخصائصها (2)", icon: Box },
               { id: 5, title: "الذوبان", icon: Droplets },
               { id: 6, title: "التجمد", icon: Snowflake },
               { id: 8, title: "موضوع تكنولوجي: صنع مجسم لرجل آلي", icon: PenTool },
          ]
      }
  ];

  // --- DATA FOR AL-MUNIR LEVEL 4 UNIT 3 ---
  const level4MunirUnit3 = [
      {
          title: "دورات الحياة والتوالد والوراثة",
          icon: RefreshCw,
          colorTheme: "bg-pink-600",
          borderColor: "border-pink-700",
          shadowColor: "shadow-pink-200",
          lessons: [
               { id: 4, title: "التوالد والانتقال عند النباتات", icon: Sprout },
               { id: 5, title: "انتقال الماء والغذاء عند النباتات", icon: Droplets },
               { id: 6, title: "التوالد عند الحيوانات", icon: Rabbit },
               { id: 7, title: "الخصائص الوراثية وغير الوراثية عند الكائنات الحية", icon: Activity },
               { id: 8, title: "موضوع تكنولوجي: إنجاز بطاقات تعليمية", icon: FileText },
          ]
      }
  ];

  // --- DATA FOR AL-MUNIR LEVEL 4 UNIT 4 ---
  const level4MunirUnit4 = [
      {
          title: "أشكال وطرق نقل الطاقة",
          icon: Zap,
          colorTheme: "bg-orange-600",
          borderColor: "border-orange-700",
          shadowColor: "shadow-orange-200",
          lessons: [
               { id: 4, title: "مصادر الطاقة", icon: Sun },
               { id: 5, title: "الدارة الكهربائية البسيطة", icon: Zap },
               { id: 6, title: "الكشف عن عملية في دارة بسيطة", icon: SearchCheck },
               { id: 7, title: "الضغط وخواصه", icon: Activity },
               { id: 8, title: "الآلات وحركة الأجسام", icon: Move },
               { id: 9, title: "موضوع تكنولوجي: إنجاز مصباح الجيب", icon: Lightbulb },
          ]
      }
  ];

  // --- DATA FOR AL-MUNIR LEVEL 4 UNIT 5 ---
  const level4MunirUnit5 = [
      {
          title: "الموارد الطبيعية – الأرض والفضاء",
          icon: Globe,
          colorTheme: "bg-green-600",
          borderColor: "border-green-700",
          shadowColor: "shadow-green-200",
          lessons: [
               { id: 4, title: "موارد الأرض", icon: Mountain },
               { id: 5, title: "أهمية النباتات في توازن البيئة", icon: Leaf },
               { id: 6, title: "أطوار القمر", icon: Moon },
               { id: 7, title: "الضوء والظلال", icon: Sun },
               { id: 8, title: "الليل والنهار", icon: CloudSun },
               { id: 9, title: "موضوع تكنولوجي: بناء مجسم يمثل رحلة ماء مالج", icon: Droplets },
          ]
      }
  ];

  // --- DATA FOR AL-MUNIR LEVEL 4 UNIT 6 ---
  const level4MunirUnit6 = [
      {
          title: "الخصائص الطبيعية للأرض ومواردها",
          icon: Globe,
          colorTheme: "bg-sky-600",
          borderColor: "border-sky-700",
          shadowColor: "shadow-sky-200",
          lessons: [
               { id: 1, title: "موارد الأرض وتغيراتها", icon: Mountain },
               { id: 2, title: "القمر من حولنا", icon: Moon },
               { id: 3, title: "الطقس والمناخ", icon: CloudSun },
               { id: 4, title: "مشروع مرتبط بأهداف الوحدة", icon: PenTool },
          ]
      }
  ];

  // --- DATA FOR FADAA LEVEL 6 UNIT 1 ---
  const level6FadaaUnit1 = [
      {
          title: "المادة والهواء",
          icon: Wind,
          colorTheme: "bg-blue-600",
          borderColor: "border-blue-700",
          shadowColor: "shadow-blue-200",
          lessons: [
               { id: 1, title: "الهواء من حولنا", icon: Wind },
               { id: 2, title: "الاحتراقات", icon: Flame },
               { id: 3, title: "تصنيف المادة وخصائصها", icon: Box },
               { id: 4, title: "تغيرات المادة (1)", icon: RefreshCw },
               { id: 5, title: "تغيرات المادة (2)", icon: RefreshCw },
               { id: 6, title: "مشروع تكنولوجي", icon: PenTool },
               { id: 7, title: "Les personnages de Scratch", icon: MousePointerClick, resourceType: "معلوميات" },
          ]
      },
      {
          title: "صحة الإنسان",
          icon: Brain,
          colorTheme: "bg-indigo-600",
          borderColor: "border-indigo-700",
          shadowColor: "shadow-indigo-200",
          lessons: [
               { id: 8, title: "الحساسية المفرطة", icon: ShieldCheck },
               { id: 9, title: "التحركات الإرادية واللاإرادية والانعكاس", icon: Activity },
               { id: 10, title: "وقاية الجهاز العصبي", icon: Brain },
               { id: 11, title: "التغذية السليمة", icon: Apple },
               { id: 12, title: "مشروع تكنولوجي", icon: PenTool },
               { id: 13, title: "Les blocs d’instruction (1)", icon: Box, resourceType: "معلوميات" },
          ]
      },
      {
          title: "البيئة",
          icon: Globe,
          colorTheme: "bg-emerald-600",
          borderColor: "border-emerald-700",
          shadowColor: "shadow-emerald-200",
          lessons: [
               { id: 14, title: "مكونات الوسط الحي", icon: Sprout },
               { id: 15, title: "العلاقات الغذائية بين مكونات الوسط البيئي", icon: PawPrint },
               { id: 16, title: "اضطراب التوازن البيئي", icon: AlertIcon },
               { id: 17, title: "المحافظة على التوازن البيئي", icon: Leaf },
               { id: 18, title: "مشروع تكنولوجي", icon: PenTool },
               { id: 19, title: "Les blocs d’instruction (2)", icon: Box, resourceType: "معلوميات" },
          ]
      }
  ];

  // --- DATA FOR FADAA LEVEL 6 UNIT 2 ---
  const level6FadaaUnit2 = [
      {
          title: "الطاقة الكهربائية",
          icon: Zap,
          colorTheme: "bg-orange-600",
          borderColor: "border-orange-700",
          shadowColor: "shadow-orange-200",
          lessons: [
               { id: 1, title: "الطاقة الكهربائية", icon: Zap },
               { id: 2, title: "استهلاك الطاقة الكهربائية", icon: Plug },
          ]
      },
      {
          title: "القوة والحركة",
          icon: Hammer,
          colorTheme: "bg-amber-600",
          borderColor: "border-amber-700",
          shadowColor: "shadow-amber-200",
          lessons: [
               { id: 3, title: "الرافعات – قانون الرافعات", icon: Scale },
               { id: 4, title: "أنواع الرافعات", icon: Hammer },
               { id: 5, title: "مشروع تكنولوجي", icon: PenTool },
               { id: 6, title: "Contrôler les personnages (1)", icon: MousePointerClick, resourceType: "معلوميات" },
          ]
      }
  ];

  // --- DATA FOR FADAA LEVEL 6 UNIT 3 ---
  const level6FadaaUnit3 = [
      {
          title: "التكاثر عند الإنسان",
          icon: Baby,
          colorTheme: "bg-rose-600",
          borderColor: "border-rose-700",
          shadowColor: "shadow-rose-200",
          lessons: [
               { id: 1, title: "البلوغ والأعضاء التناسلية", icon: Activity },
               { id: 2, title: "الولادة عند الإنسان (1)", icon: Baby },
               { id: 4, title: "مراحل الولادة", icon: HeartPulse }, 
          ]
      },
      {
          title: "التكاثر عند الكائنات الحية",
          icon: Rabbit,
          colorTheme: "bg-pink-600",
          borderColor: "border-pink-700",
          shadowColor: "shadow-pink-200",
          lessons: [
               { id: 3, title: "دورات الحياة والتزاوج والتوالد", icon: RefreshCw },
               { id: 5, title: "مشروع تكنولوجي", icon: PenTool },
               { id: 6, title: "Contrôler les personnages (2)", icon: MousePointerClick, resourceType: "معلوميات" },
          ]
      }
  ];

  // --- DATA FOR FADAA LEVEL 6 UNIT 4 ---
  const level6FadaaUnit4 = [
      {
          title: "الماء والتربة",
          icon: Droplets,
          colorTheme: "bg-blue-600",
          borderColor: "border-blue-700",
          shadowColor: "shadow-blue-200",
          lessons: [
               { id: 1, title: "الماء على سطح الأرض", icon: Globe },
               { id: 2, title: "التنوع البيولوجي البحري", icon: Anchor },
               { id: 3, title: "الخصائص الطبيعية للتربة وتوزيعها", icon: Mountain },
          ]
      },
      {
          title: "الأرض والفضاء",
          icon: Sun,
          colorTheme: "bg-indigo-600",
          borderColor: "border-indigo-700",
          shadowColor: "shadow-indigo-200",
          lessons: [
               { id: 4, title: "النظام الشمسي", icon: Sun },
               { id: 5, title: "الصخور والمعادن", icon: Mountain },
               { id: 6, title: "الإحساس البصري", icon: Eye },
               { id: 7, title: "مشروع تكنولوجي", icon: PenTool },
               { id: 8, title: "Personnaliser le décor", icon: MousePointerClick, resourceType: "معلوميات" },
          ]
      }
  ];

  // --- DATA FOR FADAA LEVEL 6 UNIT 5 ---
  const level6FadaaUnit5 = [
      {
          title: "التقويم والدعم",
          icon: ClipboardCheck,
          colorTheme: "bg-slate-600",
          borderColor: "border-slate-700",
          shadowColor: "shadow-slate-200",
          lessons: [
               { id: 1, title: "تقويم ودعم تعلمات الأساس الثاني", icon: ClipboardCheck },
               { id: 2, title: "إجراءات آخر السنة", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-MUFID LEVEL 6 UNIT 1 ---
  const level6MufidUnit1 = [
      {
          title: "المادة وخصائصها",
          icon: Box,
          colorTheme: "bg-blue-600",
          borderColor: "border-blue-700",
          shadowColor: "shadow-blue-200",
          lessons: [
               { id: 1, title: "خصائص المادة (الكتلة – الحجم – الكثافة – الشكل)", icon: Box },
               { id: 2, title: "التحولات الفيزيائية للمادة", icon: RefreshCw },
          ]
      },
      {
          title: "الكيمياء والخلائط",
          icon: FlaskConical,
          colorTheme: "bg-indigo-600",
          borderColor: "border-indigo-700",
          shadowColor: "shadow-indigo-200",
          lessons: [
               { id: 3, title: "التحولات الكيميائية للمادة", icon: FlaskConical },
               { id: 4, title: "الخليط وطرق فصل مكوناتها (الترشيح – التقطير – الترسيب…)", icon: Filter },
          ]
      }
  ];

  // --- DATA FOR AL-MUFID LEVEL 6 UNIT 2 ---
  const level6MufidUnit2 = [
      {
          title: "الطاقة والحرارة",
          icon: Zap,
          colorTheme: "bg-amber-600",
          borderColor: "border-amber-700",
          shadowColor: "shadow-amber-200",
          lessons: [
               { id: 1, title: "مصادر الطاقة", icon: Sun },
               { id: 2, title: "انتقال الحرارة", icon: Thermometer },
               { id: 3, title: "تحولات الطاقة", icon: RefreshCw },
          ]
      },
      {
          title: "الكهرباء والسلامة",
          icon: Plug,
          colorTheme: "bg-orange-600",
          borderColor: "border-orange-700",
          shadowColor: "shadow-orange-200",
          lessons: [
               { id: 4, title: "السلامة عند استعمال الكهرباء", icon: ShieldCheck },
               { id: 5, title: "ترشيد استهلاك الطاقة", icon: Leaf },
          ]
      }
  ];

  // --- DATA FOR AL-MUFID LEVEL 6 UNIT 3 ---
  const level6MufidUnit3 = [
      {
          title: "الحركة والقوى",
          icon: Move,
          colorTheme: "bg-red-600",
          borderColor: "border-red-700",
          shadowColor: "shadow-red-200",
          lessons: [
               { id: 1, title: "الحركة وأنواعها (مستقيمة – منحنية – دورانية)", icon: Activity },
               { id: 2, title: "القوى وتأثيراتها", icon: Magnet },
          ]
      },
      {
          title: "السرعة والسلامة",
          icon: TrafficCone,
          colorTheme: "bg-rose-600",
          borderColor: "border-rose-700",
          shadowColor: "shadow-rose-200",
          lessons: [
               { id: 3, title: "السرعة: المسافة والزمن", icon: Clock },
               { id: 4, title: "الوقاية من حوادث السير", icon: ShieldCheck },
          ]
      }
  ];

  // --- DATA FOR AL-MUFID LEVEL 6 UNIT 4 ---
  const level6MufidUnit4 = [
      {
          title: "التوازنات الطبيعية",
          icon: Globe,
          colorTheme: "bg-emerald-600",
          borderColor: "border-emerald-700",
          shadowColor: "shadow-emerald-200",
          lessons: [
               { id: 1, title: "التوازنات الطبيعية", icon: Scale },
               { id: 2, title: "السلاسل الغذائية", icon: PawPrint },
               { id: 3, title: "العوامل المؤثرة في الوسط", icon: Sun },
          ]
      },
      {
          title: "البيئة والتلوث",
          icon: AlertIcon,
          colorTheme: "bg-green-600",
          borderColor: "border-green-700",
          shadowColor: "shadow-green-200",
          lessons: [
               { id: 4, title: "التلوث البيئي وأنواعه", icon: AlertIcon },
               { id: 5, title: "حماية البيئة وترشيد الموارد", icon: Leaf },
          ]
      }
  ];

  // --- DATA FOR AL-MUFID LEVEL 6 UNIT 5 ---
  const level6MufidUnit5 = [
      {
          title: "التكاثر",
          icon: Sprout,
          colorTheme: "bg-teal-600",
          borderColor: "border-teal-700",
          shadowColor: "shadow-teal-200",
          lessons: [
               { id: 1, title: "التكاثر عند النباتات", icon: Flower },
               { id: 2, title: "التكاثر عند الحيوانات", icon: Rabbit },
          ]
      },
      {
          title: "جسم الإنسان",
          icon: HeartPulse,
          colorTheme: "bg-cyan-600",
          borderColor: "border-cyan-700",
          shadowColor: "shadow-cyan-200",
          lessons: [
               { id: 3, title: "الهضم عند الإنسان", icon: Apple },
               { id: 4, title: "التنفس والدورة الدموية", icon: Activity },
               { id: 5, title: "الصحة والوقاية", icon: ShieldCheck },
          ]
      }
  ];

  // --- DATA FOR AL-TAJDID LEVEL 6 UNIT 1 ---
  const level6TajdidUnit1 = [
      {
          title: "المادة وخصائصها",
          icon: Box,
          colorTheme: "bg-teal-600",
          borderColor: "border-teal-700",
          shadowColor: "shadow-teal-200",
          lessons: [
               { id: 1, title: "خصائص المادة", icon: Box },
               { id: 2, title: "التحولات الفيزيائية للمادة", icon: RefreshCw },
          ]
      },
      {
          title: "الكيمياء والخلائط",
          icon: FlaskConical,
          colorTheme: "bg-cyan-600",
          borderColor: "border-cyan-700",
          shadowColor: "shadow-cyan-200",
          lessons: [
               { id: 3, title: "التحولات الكيميائية", icon: FlaskConical },
               { id: 4, title: "الخلائط وطرق فصل مكوناتها", icon: Filter },
          ]
      }
  ];

  // --- DATA FOR AL-TAJDID LEVEL 6 UNIT 2 ---
  const level6TajdidUnit2 = [
      {
          title: "الطاقة والحرارة",
          icon: Sun,
          colorTheme: "bg-green-600",
          borderColor: "border-green-700",
          shadowColor: "shadow-green-200",
          lessons: [
               { id: 1, title: "مصادر الطاقة", icon: Sun },
               { id: 2, title: "انتقال الحرارة", icon: Thermometer },
               { id: 3, title: "تحولات الطاقة", icon: RefreshCw },
          ]
      },
      {
          title: "الكهرباء والسلامة",
          icon: Plug,
          colorTheme: "bg-emerald-600",
          borderColor: "border-emerald-700",
          shadowColor: "shadow-emerald-200",
          lessons: [
               { id: 4, title: "السلامة عند استعمال الكهرباء", icon: ShieldCheck },
               { id: 5, title: "الاقتصاد في استهلاك الطاقة", icon: Leaf },
          ]
      }
  ];

  // --- DATA FOR AL-TAJDID LEVEL 6 UNIT 3 ---
  const level6TajdidUnit3 = [
      {
          title: "الحركة والقوى",
          icon: Move,
          colorTheme: "bg-red-600",
          borderColor: "border-red-700",
          shadowColor: "shadow-red-200",
          lessons: [
               { id: 1, title: "أنواع الحركات", icon: RefreshCw },
               { id: 2, title: "القوى وتأثيراتها", icon: Magnet },
          ]
      },
      {
          title: "السرعة والسلامة",
          icon: TrafficCone,
          colorTheme: "bg-rose-600",
          borderColor: "border-rose-700",
          shadowColor: "shadow-rose-200",
          lessons: [
               { id: 3, title: "السرعة: حساب المسافة والزمن", icon: Clock },
               { id: 4, title: "السلامة الطرقية", icon: ShieldCheck },
          ]
      }
  ];

  // --- DATA FOR AL-TAJDID LEVEL 6 UNIT 4 ---
  const level6TajdidUnit4 = [
      {
          title: "الوسط البيئي",
          icon: Globe,
          colorTheme: "bg-yellow-600",
          borderColor: "border-yellow-700",
          shadowColor: "shadow-yellow-200",
          lessons: [
               { id: 1, title: "العوامل المؤثرة في الوسط الطبيعي", icon: Sun },
               { id: 2, title: "السلاسل الغذائية والتوازن البيئي", icon: PawPrint },
          ]
      },
      {
          title: "حماية البيئة",
          icon: Leaf,
          colorTheme: "bg-amber-600",
          borderColor: "border-amber-700",
          shadowColor: "shadow-amber-200",
          lessons: [
               { id: 3, title: "التلوث البيئي وأنواعه", icon: AlertIcon },
               { id: 4, title: "طرق حماية البيئة", icon: Leaf },
          ]
      }
  ];

  // --- DATA FOR AL-TAJDID LEVEL 6 UNIT 5 ---
  const level6TajdidUnit5 = [
      {
          title: "التكاثر",
          icon: Sprout,
          colorTheme: "bg-purple-600",
          borderColor: "border-purple-700",
          shadowColor: "shadow-purple-200",
          lessons: [
               { id: 1, title: "التكاثر عند النباتات", icon: Flower },
               { id: 2, title: "التكاثر عند الحيوانات", icon: Rabbit },
          ]
      },
      {
          title: "جسم الإنسان والصحة",
          icon: HeartPulse,
          colorTheme: "bg-fuchsia-600",
          borderColor: "border-fuchsia-700",
          shadowColor: "shadow-fuchsia-200",
          lessons: [
               { id: 3, title: "الجهاز الهضمي عند الإنسان", icon: Apple },
               { id: 4, title: "الجهاز التنفسي والدوري", icon: Activity },
               { id: 5, title: "الصحة والوقاية", icon: ShieldCheck },
          ]
      }
  ];


  // --- DATA FOR FADAA LEVEL 4 (Specific Request - Digital Resources Page) ---
  const level4FadaaUnit1 = [
      {
          title: "الموارد الرقمية: الوقاية من الأمراض",
          icon: Stethoscope,
          colorTheme: "bg-teal-500",
          borderColor: "border-teal-600",
          shadowColor: "shadow-teal-200",
          lessons: [
               { id: 1, title: "شريط فيديو: طرق انتقال الأمراض المعدية (كورونا نموذجاً)", icon: Bug, resourceType: "فيديو تفاعلي" },
               { id: 2, title: "محاكاة ثلاثية الأبعاد: أعراض المرض والوقاية منه", icon: ShieldCheck, resourceType: "محاكاة 3D" },
               { id: 3, title: "تمرين تفاعلي: فرز السلوكيات الصحية والضارة", icon: Activity, resourceType: "تمرين تفاعلي" },
          ]
      },
      {
          title: "الموارد الرقمية: البيئة والصحة",
          icon: Leaf,
          colorTheme: "bg-emerald-500",
          borderColor: "border-emerald-600",
          shadowColor: "shadow-emerald-200",
          lessons: [
               { id: 4, title: "فيديو وثائقي: تأثير التلوث على صحة الإنسان", icon: AlertIcon, resourceType: "فيديو" },
               { id: 5, title: "لعبة تربوية: أحافظ على بيئتي نظيفة", icon: RefreshCw, resourceType: "لعبة رقمية" },
               { id: 6, title: "مشروع رقمي: تصميم مطوية إلكترونية للوقاية", icon: ClipboardCheck, resourceType: "مشروع مدمج" },
          ]
      }
  ];

  const level4FadaaUnit2 = [
      {
          title: "الموارد الرقمية: المادة وخصائصها",
          icon: Box,
          colorTheme: "bg-indigo-500",
          borderColor: "border-indigo-600",
          shadowColor: "shadow-indigo-200",
          lessons: [
               { id: 1, title: "مختبر افتراضي: تصنيف المواد (صلب، سائل، غاز)", icon: Box, resourceType: "مختبر افتراضي" },
               { id: 2, title: "تجربة تفاعلية: قياس الكتلة والحجم", icon: Scale, resourceType: "تجربة تفاعلية" },
               { id: 3, title: "فيديو تعليمي: الانصهار والتجمد في الطبيعة", icon: Snowflake, resourceType: "فيديو" },
          ]
      },
      {
          title: "الموارد الرقمية: الضوء والألوان",
          icon: Lightbulb,
          colorTheme: "bg-yellow-500",
          borderColor: "border-yellow-600",
          shadowColor: "shadow-yellow-200",
          lessons: [
               { id: 4, title: "محاكاة: الأجسام الشفافة والمعتمة والظلال", icon: CloudSun, resourceType: "محاكاة" },
               { id: 5, title: "تجربة رقمية: تبدد الضوء الأبيض (قوس قزح)", icon: Sparkles, resourceType: "تجربة رقمية" },
               { id: 6, title: "كويز تفاعلي: خصائص الضوء", icon: MousePointerClick, resourceType: "مسابقة" },
          ]
      }
  ];

  const level4FadaaUnit3 = [
      {
          title: "الموارد الرقمية: الكهرباء",
          icon: Zap,
          colorTheme: "bg-amber-500",
          borderColor: "border-amber-600",
          shadowColor: "shadow-amber-200",
          lessons: [
               { id: 1, title: "بناء دارة كهربائية بسيطة (محاكي الدارات)", icon: Zap, resourceType: "تطبيق تفاعلي" },
               { id: 2, title: "فيديو: المواد الموصلة والمواد العازلة", icon: Plug, resourceType: "فيديو" },
               { id: 3, title: "لعبة: اكتشف العطب في الدارة الكهربائية", icon: ZapOff, resourceType: "لعبة تعليمية" },
          ]
      },
      {
          title: "تطبيقات الكهرباء",
          icon: Lightbulb,
          colorTheme: "bg-orange-500",
          borderColor: "border-orange-600",
          shadowColor: "shadow-orange-200",
          lessons: [
               { id: 4, title: "تجربة: التركيب على التوالي والتركيب على التوازي", icon: Lightbulb, resourceType: "تجربة افتراضية" },
               { id: 5, title: "دليل تفاعلي: السلامة من الأخطار الكهربائية", icon: ShieldCheck, resourceType: "كتاب تفاعلي" },
               { id: 6, title: "فيديو: خطوات صنع لعبة كهربائية", icon: PenTool, resourceType: "فيديو مشروع" },
          ]
      }
  ];

  const level4FadaaUnit4 = [
      {
          title: "الموارد الرقمية: القوى والآلات",
          icon: Hammer,
          colorTheme: "bg-red-500",
          borderColor: "border-red-600",
          shadowColor: "shadow-red-200",
          lessons: [
               { id: 1, title: "فيديو: مفعول القوة (تحريك/إيقاف/تشويه)", icon: Move, resourceType: "فيديو شارح" },
               { id: 2, title: "محاكاة: كيف تعمل الرافعة؟", icon: Hammer, resourceType: "محاكاة فيزيائية" },
               { id: 3, title: "تجربة: قوة النابض واستعمالاته", icon: Activity, resourceType: "تجربة مصورة" },
          ]
      },
      {
          title: "الموارد الرقمية: الطاقة والحرارة",
          icon: Flame,
          colorTheme: "bg-rose-500",
          borderColor: "border-rose-600",
          shadowColor: "shadow-rose-200",
          lessons: [
               { id: 4, title: "صور تفاعلية: مصادر الطاقة المتجددة", icon: Sun, resourceType: "صور تفاعلية" },
               { id: 5, title: "فيديو: طرق انتشار الحرارة", icon: Thermometer, resourceType: "فيديو" },
               { id: 6, title: "مسابقة: سلوكيات ترشيد الطاقة", icon: Battery, resourceType: "مسابقة" },
          ]
      }
  ];

  const level4FadaaUnit5 = [
      {
          title: "الموارد الرقمية: الكائنات الحية",
          icon: Fingerprint,
          colorTheme: "bg-green-500",
          borderColor: "border-green-600",
          shadowColor: "shadow-green-200",
          lessons: [
               { id: 1, title: "لعبة التصنيف: الخصائص الوراثية للحيوانات", icon: PawPrint, resourceType: "لعبة تصنيف" },
               { id: 2, title: "فيديو: البقاء على قيد الحياة (السلوك الغريزي)", icon: HeartPulse, resourceType: "فيديو وثائقي" },
               { id: 3, title: "متحف رقمي: أنواع النباتات وخصائصها", icon: Leaf, resourceType: "تطبيق" },
          ]
      },
      {
          title: "الموارد الرقمية: التوالد والوراثة",
          icon: RefreshCw,
          colorTheme: "bg-lime-500",
          borderColor: "border-lime-600",
          shadowColor: "shadow-lime-200",
          lessons: [
               { id: 4, title: "فيديو مسرع: مراحل نمو وتكاثر النباتات", icon: Sprout, resourceType: "فيديو Time-lapse" },
               { id: 5, title: "مقارنة تفاعلية: الحيوانات الولودة والبيوضة", icon: Rabbit, resourceType: "تمرين تفاعلي" },
               { id: 6, title: "قصة رقمية: رعاية الصغار عند الحيوانات", icon: Baby, resourceType: "قصة مصورة" },
          ]
      }
  ];

  const level4FadaaUnit6 = [
      {
          title: "الموارد الرقمية: كوكب الأرض",
          icon: Globe,
          colorTheme: "bg-blue-500",
          borderColor: "border-blue-600",
          shadowColor: "shadow-blue-200",
          lessons: [
               { id: 1, title: "خريطة تفاعلية: توزيع الماء واليابسة", icon: Globe, resourceType: "خريطة تفاعلية" },
               { id: 2, title: "فيديو: دورة الماء في الطبيعة", icon: Droplets, resourceType: "فيديو" },
               { id: 3, title: "معرض الصخور والمعادن الرقمي", icon: Mountain, resourceType: "صور 360 درجة" },
          ]
      },
      {
          title: "الموارد الرقمية: النظام الشمسي",
          icon: Sun,
          colorTheme: "bg-sky-500",
          borderColor: "border-sky-600",
          shadowColor: "shadow-sky-200",
          lessons: [
               { id: 4, title: "محاكاة الفضاء: دوران الأرض وتعاقب الليل والنهار", icon: RefreshCw, resourceType: "محاكاة فلكية" },
               { id: 5, title: "تطبيق: أطوار القمر خلال الشهر", icon: Moon, resourceType: "تطبيق رصد" },
               { id: 6, title: "فيديو توضيحي: لماذا تحدث الفصول الأربعة؟", icon: CloudSun, resourceType: "فيديو" },
          ]
      }
  ];


  // --- DATA FOR LIFE SKILLS LEVEL 1 UNIT 1 ---
  const level1LifeSkillsUnit1 = [
      {
          title: "علاقتي بذاتي",
          icon: Smile,
          colorTheme: "bg-rose-500",
          borderColor: "border-rose-600",
          shadowColor: "shadow-rose-200",
          lessons: [
               { id: 1, title: "من أنا؟ أقدم نفسي", icon: Smile },
               { id: 2, title: "مشاعري: الفرح والحزن", icon: HeartPulse },
               { id: 3, title: "أعتني بنظافة جسمي", icon: GlassWater },
          ]
      },
      {
          title: "علاقتي بأسرتي",
          icon: Users,
          colorTheme: "bg-pink-500",
          borderColor: "border-pink-600",
          shadowColor: "shadow-pink-200",
          lessons: [
               { id: 4, title: "أفراد أسرتي", icon: Users },
               { id: 5, title: "أحترم والدي", icon: HeartHandshake },
               { id: 6, title: "أشارك في أعمال البيت", icon: HandHelping },
          ]
      },
      {
          title: "علاقتي بالآخرين",
          icon: HandHelping,
          colorTheme: "bg-fuchsia-500",
          borderColor: "border-fuchsia-600",
          shadowColor: "shadow-fuchsia-200",
          lessons: [
               { id: 7, title: "ألقي التحية وأردها", icon: Volume2 },
               { id: 8, title: "أستأذن وأشكر", icon: SpeechBubbleIcon },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR LIFE SKILLS LEVEL 1 UNIT 2 ---
  const level1LifeSkillsUnit2 = [
      {
          title: "حياتي المدرسية",
          icon: SchoolIcon,
          colorTheme: "bg-orange-500",
          borderColor: "border-orange-600",
          shadowColor: "shadow-orange-200",
          lessons: [
               { id: 1, title: "طريقي إلى المدرسة", icon: Map },
               { id: 2, title: "مرافق مدرستي", icon: SchoolIcon },
               { id: 3, title: "أحترم أستاذي وأصدقائي", icon: Users },
          ]
      },
      {
          title: "تنظيم عملي",
          icon: Clock,
          colorTheme: "bg-amber-500",
          borderColor: "border-amber-600",
          shadowColor: "shadow-amber-200",
          lessons: [
               { id: 4, title: "أرتب أدواتي ومحفظتي", icon: Box },
               { id: 5, title: "أحترم وقت الدخول والخروج", icon: Clock },
               { id: 6, title: "أنجز واجباتي", icon: PenTool },
          ]
      },
      {
          title: "العيش المشترك",
          icon: HeartHandshake,
          colorTheme: "bg-yellow-500",
          borderColor: "border-yellow-600",
          shadowColor: "shadow-yellow-200",
          lessons: [
               { id: 7, title: "ألعب بنظام في الساحة", icon: Activity },
               { id: 8, title: "أحافظ على نظافة قسمي", icon: RefreshCw },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR LIFE SKILLS LEVEL 1 UNIT 3 ---
  const level1LifeSkillsUnit3 = [
      {
          title: "سلامتي",
          icon: ShieldCheck,
          colorTheme: "bg-amber-500",
          borderColor: "border-amber-600",
          shadowColor: "shadow-amber-200",
          lessons: [
               { id: 1, title: "أخطار اللعب في الشارع", icon: AlertIcon },
               { id: 2, title: "الأدوات الحادة خطيرة", icon: ScissorsIcon },
               { id: 3, title: "لا ألمس المقابس الكهربائية", icon: Plug },
          ]
      },
      {
          title: "السلامة الطرقية",
          icon: TrafficCone,
          colorTheme: "bg-orange-500",
          borderColor: "border-orange-600",
          shadowColor: "shadow-orange-200",
          lessons: [
               { id: 4, title: "كيف أعبر الطريق؟", icon: Footprints },
               { id: 5, title: "أحترم إشارات المرور", icon: TrafficCone },
               { id: 6, title: "ممر الراجلين", icon: Move },
          ]
      },
      {
          title: "الإسعافات الأولية",
          icon: HeartPulse,
          colorTheme: "bg-red-500",
          borderColor: "border-red-600",
          shadowColor: "shadow-red-200",
          lessons: [
               { id: 7, title: "ماذا أفعل عند الجرح؟", icon: HeartPulse },
               { id: 8, title: "أطلب النجدة عند الخطر", icon: PhoneIcon },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR LIFE SKILLS LEVEL 1 UNIT 4 ---
  const level1LifeSkillsUnit4 = [
      {
          title: "صحتي وغذائي",
          icon: Apple,
          colorTheme: "bg-emerald-500",
          borderColor: "border-emerald-600",
          shadowColor: "shadow-emerald-200",
          lessons: [
               { id: 1, title: "أغسل يدي قبل الأكل", icon: GlassWater },
               { id: 2, title: "أتناول طعاماً صحياً", icon: Apple },
               { id: 3, title: "آداب الأكل والشرب", icon: Utensils },
          ]
      },
      {
          title: "نظافتي الشخصية",
          icon: ShowerIcon,
          colorTheme: "bg-green-500",
          borderColor: "border-green-600",
          shadowColor: "shadow-green-200",
          lessons: [
               { id: 4, title: "أستحم بانتظام", icon: Droplets },
               { id: 5, title: "أنظف أسناني", icon: Smile },
               { id: 6, title: "أقص أظافري", icon: ScissorsIcon },
          ]
      },
      {
          title: "الرياضة والنوم",
          icon: Activity,
          colorTheme: "bg-teal-500",
          borderColor: "border-teal-600",
          shadowColor: "shadow-teal-200",
          lessons: [
               { id: 7, title: "أنام باكراً لأستيقظ نشيطاً", icon: Bed },
               { id: 8, title: "الرياضة مفيدة لجسمي", icon: Activity },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR LIFE SKILLS LEVEL 1 UNIT 5 ---
  const level1LifeSkillsUnit5 = [
      {
          title: "البيئة ومحيطي",
          icon: Globe,
          colorTheme: "bg-cyan-500",
          borderColor: "border-cyan-600",
          shadowColor: "shadow-cyan-200",
          lessons: [
               { id: 1, title: "أحافظ على نظافة الحي", icon: RefreshCw },
               { id: 2, title: "أرمي الأزبال في القمامة", icon: TrashIcon },
               { id: 3, title: "لا ألوث الماء", icon: Droplets },
          ]
      },
      {
          title: "النباتات والحيوانات",
          icon: Sprout,
          colorTheme: "bg-sky-500",
          borderColor: "border-sky-600",
          shadowColor: "shadow-sky-200",
          lessons: [
               { id: 4, title: "أعتني بنباتات بيتي", icon: Sprout },
               { id: 5, title: "أرفق بالحيوانات", icon: PawPrint },
               { id: 6, title: "أشارك في البستنة", icon: Flower },
          ]
      },
      {
          title: "السلوك المدني",
          icon: Users,
          colorTheme: "bg-blue-500",
          borderColor: "border-blue-600",
          shadowColor: "shadow-blue-200",
          lessons: [
               { id: 7, title: "أحترم الملك العام", icon: StoreIcon },
               { id: 8, title: "أتطوع في حملة النظافة", icon: HandHelping },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR LIFE SKILLS LEVEL 1 UNIT 6 ---
  const level1LifeSkillsUnit6 = [
      {
          title: "مهاراتي المالية",
          icon: Wallet,
          colorTheme: "bg-indigo-500",
          borderColor: "border-indigo-600",
          shadowColor: "shadow-indigo-200",
          lessons: [
               { id: 1, title: "النقود واستعمالاتها", icon: Wallet },
               { id: 2, title: "حصالة نقودي (التوفير)", icon: Box },
               { id: 3, title: "لعبة البيع والشراء", icon: StoreIcon },
          ]
      },
      {
          title: "التكنولوجيا والترفيه",
          icon: MonitorIcon,
          colorTheme: "bg-violet-500",
          borderColor: "border-violet-600",
          shadowColor: "shadow-violet-200",
          lessons: [
               { id: 4, title: "أستعمل الهاتف بحذر", icon: SmartphoneIcon },
               { id: 5, title: "ألعاب مفيدة لذكائي", icon: Brain },
               { id: 6, title: "لا أكثر من مشاهدة التلفاز", icon: MonitorIcon },
          ]
      },
      {
          title: "وطني وأعيادي",
          icon: FlagIcon,
          colorTheme: "bg-purple-500",
          borderColor: "border-purple-600",
          shadowColor: "shadow-purple-200",
          lessons: [
               { id: 7, title: "علم وطني ونشيده", icon: FlagIcon },
               { id: 8, title: "أفرح في العيد", icon: Sparkles },
               { id: 9, title: "تقويم ودعم سنوي", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR FADAA LEVEL 1 UNIT 1 (THE SENSES) ---
  const level1FadaaUnit1 = [
      {
          title: "اكتشاف الحواس (1)",
          icon: Fingerprint,
          colorTheme: "bg-lime-500",
          borderColor: "border-lime-600",
          shadowColor: "shadow-lime-200",
          lessons: [
               { id: 1, title: "بماذا أتعرف على الأشياء؟ (اللمس)", icon: Fingerprint },
               { id: 2, title: "بماذا أميز الروائح؟ (الشم)", icon: Wind },
               { id: 3, title: "بماذا أميز الطعم؟ (الذوق)", icon: Utensils },
          ]
      },
      {
          title: "اكتشاف الحواس (2)",
          icon: Eye,
          colorTheme: "bg-emerald-500",
          borderColor: "border-emerald-600",
          shadowColor: "shadow-emerald-200",
          lessons: [
               { id: 4, title: "بماذا أرى الأشياء؟ (البصر)", icon: Eye },
               { id: 5, title: "بماذا أسمع الأصوات؟ (السمع)", icon: Ear },
               { id: 6, title: "تكامل الحواس", icon: Brain },
          ]
      },
      {
          title: "وقاية الحواس",
          icon: ShieldCheck,
          colorTheme: "bg-teal-500",
          borderColor: "border-teal-600",
          shadowColor: "shadow-teal-200",
          lessons: [
               { id: 7, title: "كيف أحافظ على حواسي؟ (1)", icon: ShieldCheck },
               { id: 8, title: "كيف أحافظ على حواسي؟ (2)", icon: PlusCircle },
               { id: 9, title: "حصيلة وتقويم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-WADIH LEVEL 1 UNIT 1 (SENSES) ---
  const level1WadihUnit1 = [
      {
          title: "الحواس وتمييز الأشياء",
          icon: Fingerprint,
          colorTheme: "bg-orange-500",
          borderColor: "border-orange-600",
          shadowColor: "shadow-orange-200",
          lessons: [
               { id: 1, title: "حاسة اللمس: حار أم بارد؟", icon: Thermometer },
               { id: 2, title: "حاسة اللمس: رطب أم خشن؟", icon: Fingerprint },
               { id: 3, title: "حاسة الشم: روائح زكية أم كريهة؟", icon: Wind },
          ]
      },
      {
          title: "الذوق والبصر والسمع",
          icon: Eye,
          colorTheme: "bg-cyan-500",
          borderColor: "border-cyan-600",
          shadowColor: "shadow-cyan-200",
          lessons: [
               { id: 4, title: "حاسة الذوق: حلو، مر، مالح، حامض", icon: Utensils },
               { id: 5, title: "حاسة البصر: الألوان والأشكال", icon: Eye },
               { id: 6, title: "حاسة السمع: أصوات مزعجة أم مريحة؟", icon: Ear },
          ]
      },
      {
          title: "وقاية الحواس",
          icon: ShieldCheck,
          colorTheme: "bg-red-500",
          borderColor: "border-red-600",
          shadowColor: "shadow-red-200",
          lessons: [
               { id: 7, title: "كيف أحافظ على حواسي؟ (1)", icon: ShieldCheck },
               { id: 8, title: "كيف أحافظ على حواسي؟ (2)", icon: PlusCircle },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-WADIH LEVEL 1 UNIT 2 (MOVEMENT) ---
  const level1WadihUnit2 = [
      {
          title: "الحركة والتنقل",
          icon: Footprints,
          colorTheme: "bg-emerald-500",
          borderColor: "border-emerald-600",
          shadowColor: "shadow-emerald-200",
          lessons: [
               { id: 1, title: "كيف أتنقل؟ (المشي، الجري، القفز)", icon: Footprints },
               { id: 2, title: "أعضاء الحركة عند الإنسان", icon: Activity },
               { id: 3, title: "حركات جسمي", icon: Move },
          ]
      },
      {
          title: "تنقل الحيوانات",
          icon: Rabbit, 
          colorTheme: "bg-teal-500",
          borderColor: "border-teal-600",
          shadowColor: "shadow-teal-200",
          lessons: [
               { id: 4, title: "كيف تتنقل الحيوانات على الأرض؟", icon: PawPrint },
               { id: 5, title: "كيف تتنقل الحيوانات في الماء؟", icon: Anchor },
               { id: 6, title: "كيف تتنقل الحيوانات في الهواء؟", icon: Bird },
          ]
      },
      {
          title: "وقاية الجهاز الحركي",
          icon: ShieldCheck,
          colorTheme: "bg-lime-500",
          borderColor: "border-lime-600",
          shadowColor: "shadow-lime-200",
          lessons: [
               { id: 7, title: "أحمي جسمي أثناء اللعب", icon: ShieldCheck },
               { id: 8, title: "وضعية الجسم السليمة", icon: Activity },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-WADIH LEVEL 1 UNIT 3 (NUTRITION & BREATHING) ---
  const level1WadihUnit3 = [
      {
          title: "تغذية الإنسان",
          icon: Utensils,
          colorTheme: "bg-teal-500",
          borderColor: "border-teal-600",
          shadowColor: "shadow-teal-200",
          lessons: [
               { id: 1, title: "لماذا أتغذى؟", icon: Apple },
               { id: 2, title: "مصادر أغذيتي", icon: Utensils },
               { id: 3, title: "وجباتي الغذائية اليومية", icon: Clock },
          ]
      },
      {
          title: "التنفس",
          icon: Wind,
          colorTheme: "bg-cyan-500",
          borderColor: "border-cyan-600",
          shadowColor: "shadow-cyan-200",
          lessons: [
               { id: 4, title: "حركات قفصي الصدري", icon: Activity },
               { id: 5, title: "أتنفس الهواء النقي", icon: Wind },
               { id: 6, title: "أحمي جهازي التنفسي", icon: ShieldCheck },
          ]
      },
      {
          title: "تغذية الحيوانات",
          icon: Bone,
          colorTheme: "bg-sky-500",
          borderColor: "border-sky-600",
          shadowColor: "shadow-sky-200",
          lessons: [
               { id: 7, title: "ماذا تأكل الحيوانات؟", icon: Bone },
               { id: 8, title: "نظام غذائي عاشب ولاحم", icon: PawPrint },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-WADIH LEVEL 1 UNIT 4 (WATER & NATURE) ---
  const level1WadihUnit4 = [
      {
          title: "الماء في الطبيعة",
          icon: Droplets,
          colorTheme: "bg-orange-500",
          borderColor: "border-orange-600",
          shadowColor: "shadow-orange-200",
          lessons: [
               { id: 1, title: "أين يوجد الماء؟", icon: Globe },
               { id: 2, title: "الماء العذب والماء المالح", icon: Droplets },
               { id: 3, title: "جريان الماء", icon: Wind },
          ]
      },
      {
          title: "استعمالات الماء",
          icon: HandHelping,
          colorTheme: "bg-amber-500",
          borderColor: "border-amber-600",
          shadowColor: "shadow-amber-200",
          lessons: [
               { id: 4, title: "أستعمل الماء للشرب والنظافة", icon: GlassWater },
               { id: 5, title: "أستعمل الماء للسقي", icon: Sprout },
               { id: 6, title: "ماء نقي وماء عكر", icon: Filter },
          ]
      },
      {
          title: "المحافظة على الماء",
          icon: ShieldCheck,
          colorTheme: "bg-yellow-500",
          borderColor: "border-yellow-600",
          shadowColor: "shadow-yellow-200",
          lessons: [
               { id: 7, title: "الماء ثمين", icon: Droplets },
               { id: 8, title: "أحافظ على الماء ولا أبذره", icon: ShieldCheck },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-WADIH LEVEL 1 UNIT 5 (ANIMALS & PLANTS) ---
  const level1WadihUnit5 = [
      {
          title: "الحيوانات",
          icon: PawPrint,
          colorTheme: "bg-green-500",
          borderColor: "border-green-600",
          shadowColor: "shadow-green-200",
          lessons: [
               { id: 1, title: "حيوانات أليفة ومتوحشة", icon: PawPrint },
               { id: 2, title: "صغار الحيوانات", icon: Bird }, 
               { id: 3, title: "نمو الحيوانات", icon: Activity },
          ]
      },
      {
          title: "النباتات",
          icon: Sprout,
          colorTheme: "bg-emerald-500",
          borderColor: "border-emerald-600",
          shadowColor: "shadow-emerald-200",
          lessons: [
               { id: 4, title: "أنواع النباتات", icon: Trees },
               { id: 5, title: "أجزاء النبتة", icon: Sprout },
               { id: 6, title: "نمو النبتة", icon: Flower },
          ]
      },
      {
          title: "العناية بالحياة",
          icon: HeartPulse,
          colorTheme: "bg-lime-500",
          borderColor: "border-lime-600",
          shadowColor: "shadow-lime-200",
          lessons: [
               { id: 7, title: "أعتني بالنباتات", icon: Sprout },
               { id: 8, title: "أرفق بالحيوانات", icon: HeartPulse },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-WADIH LEVEL 1 UNIT 6 (MATTER & ENERGY) ---
  const level1WadihUnit6 = [
      {
          title: "المادة وخصائصها",
          icon: Box,
          colorTheme: "bg-blue-500",
          borderColor: "border-blue-600",
          shadowColor: "shadow-blue-200",
          lessons: [
               { id: 1, title: "أجسام صلبة وأجسام سائلة", icon: Box },
               { id: 2, title: "الأجسام تقع على الأرض", icon: Anchor },
               { id: 3, title: "مواد تذوب في الماء", icon: FlaskConical },
          ]
      },
      {
          title: "الضوء والظلال",
          icon: Sun,
          colorTheme: "bg-indigo-500",
          borderColor: "border-indigo-600",
          shadowColor: "shadow-indigo-200",
          lessons: [
               { id: 4, title: "مصادر الضوء", icon: Lightbulb },
               { id: 5, title: "الظل والنور", icon: CloudSun },
               { id: 6, title: "تعاقب الليل والنهار", icon: RefreshCw },
          ]
      },
      {
          title: "الطاقة والطقس",
          icon: Zap,
          colorTheme: "bg-violet-500",
          borderColor: "border-violet-600",
          shadowColor: "shadow-violet-200",
          lessons: [
               { id: 7, title: "الكهرباء في حياتنا (السلامة)", icon: Plug },
               { id: 8, title: "حالة الطقس", icon: CloudRain },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-JADID LEVEL 1 UNIT 1 (SENSES) ---
  const level1JadidUnit1 = [
      {
          title: "الحواس",
          icon: Fingerprint,
          colorTheme: "bg-teal-500",
          borderColor: "border-teal-600",
          shadowColor: "shadow-teal-200",
          lessons: [
               { id: 1, title: "ما هي حواسي؟", icon: Brain },
               { id: 2, title: "بم أميز البارد عن الساخن؟", icon: Thermometer },
               { id: 3, title: "بم أميز الخشن عن الناعم؟", icon: Fingerprint },
          ]
      },
      {
          title: "التمييز بالحواس",
          icon: Eye,
          colorTheme: "bg-cyan-500",
          borderColor: "border-cyan-600",
          shadowColor: "shadow-cyan-200",
          lessons: [
               { id: 4, title: "بم أميز الألوان والأشكال؟", icon: Eye },
               { id: 5, title: "بم أميز الروائح؟", icon: Wind },
               { id: 6, title: "بم أميز الأصوات؟", icon: Ear },
               { id: 7, title: "بم أميز الذوق؟", icon: Utensils },
          ]
      },
      {
          title: "وقاية الحواس",
          icon: ShieldCheck,
          colorTheme: "bg-emerald-500",
          borderColor: "border-emerald-600",
          shadowColor: "shadow-emerald-200",
          lessons: [
               { id: 8, title: "هل تكفيني حاسة واحدة؟", icon: PlusCircle },
               { id: 9, title: "أحافظ على سلامة حواسي", icon: ShieldCheck },
               { id: 10, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-JADID LEVEL 1 UNIT 2 (MOVEMENT) ---
  const level1JadidUnit2 = [
      {
          title: "الحركات والتنقل",
          icon: Move,
          colorTheme: "bg-orange-500",
          borderColor: "border-orange-600",
          shadowColor: "shadow-orange-200",
          lessons: [
               { id: 1, title: "وضعية الانطلاق والوصول", icon: Footprints },
               { id: 2, title: "أنواع التنقل: المشي والجري", icon: Activity },
               { id: 3, title: "أنواع التنقل: القفز والعوم", icon: Rabbit },
          ]
      },
      {
          title: "الأطراف والمفاصل",
          icon: Bone,
          colorTheme: "bg-amber-500",
          borderColor: "border-amber-600",
          shadowColor: "shadow-amber-200",
          lessons: [
               { id: 4, title: "أطرافي تساعدني على التنقل", icon: Bone },
               { id: 5, title: "أهم مفاصل جسمي", icon: Activity },
               { id: 6, title: "حركات المفاصل: بسط وثني", icon: Move },
          ]
      },
      {
          title: "وقاية الجهاز الحركي",
          icon: ShieldCheck,
          colorTheme: "bg-red-500",
          borderColor: "border-red-600",
          shadowColor: "shadow-red-200",
          lessons: [
               { id: 7, title: "أحافظ على سلامة أطرافي", icon: ShieldCheck },
               { id: 8, title: "أهمية الرياضة للجسم", icon: HeartPulse },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-JADID LEVEL 1 UNIT 3 (NUTRITION & BREATHING) ---
  const level1JadidUnit3 = [
      {
          title: "التنفس",
          icon: Wind,
          colorTheme: "bg-sky-500",
          borderColor: "border-sky-600",
          shadowColor: "shadow-sky-200",
          lessons: [
               { id: 1, title: "أحس بحركة صدري (شهيق/زفير)", icon: Activity },
               { id: 2, title: "حركة الهواء في جسمي", icon: Wind },
               { id: 3, title: "جودة الهواء وأهميته", icon: CloudSun },
          ]
      },
      {
          title: "التغذية والنمو",
          icon: Baby,
          colorTheme: "bg-indigo-500",
          borderColor: "border-indigo-600",
          shadowColor: "shadow-indigo-200",
          lessons: [
               { id: 4, title: "كيف ينمو الرضيع؟", icon: Baby },
               { id: 5, title: "بم يتميز نمو الطفل؟", icon: Activity },
               { id: 6, title: "مصادر الأغذية (نباتي/حيواني/معدني)", icon: Apple },
          ]
      },
      {
          title: "الصحة والنظافة",
          icon: HeartPulse,
          colorTheme: "bg-violet-500",
          borderColor: "border-violet-600",
          shadowColor: "shadow-violet-200",
          lessons: [
               { id: 7, title: "الماء والغذاء والنظافة", icon: GlassWater },
               { id: 8, title: "أغذية مضرة بالصحة", icon: AlertIcon },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-JADID LEVEL 1 UNIT 4 (WATER & NATURE) ---
  const level1JadidUnit4 = [
      {
          title: "الماء في الطبيعة",
          icon: Globe,
          colorTheme: "bg-blue-500",
          borderColor: "border-blue-600",
          shadowColor: "shadow-blue-200",
          lessons: [
               { id: 1, title: "أين أجد الماء؟", icon: Globe },
               { id: 2, title: "الماء يحيط بنا", icon: Droplets },
               { id: 3, title: "الماء الصالح للشرب", icon: GlassWater },
          ]
      },
      {
          title: "استعمالات وخصائص الماء",
          icon: HandHelping,
          colorTheme: "bg-cyan-500",
          borderColor: "border-cyan-600",
          shadowColor: "shadow-cyan-200",
          lessons: [
               { id: 4, title: "في ماذا أستعمل الماء؟", icon: HandHelping },
               { id: 5, title: "هل للماء لون أو رائحة أو طعم؟", icon: FlaskConical },
               { id: 6, title: "الجسم يطفو والجسم يغوص", icon: Anchor },
          ]
      },
      {
          title: "حماية البيئة",
          icon: Sprout,
          colorTheme: "bg-green-500",
          borderColor: "border-green-600",
          shadowColor: "shadow-green-200",
          lessons: [
               { id: 7, title: "نحافظ على الماء", icon: ShieldCheck },
               { id: 8, title: "نحافظ على الطبيعة", icon: Trees },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-JADID LEVEL 1 UNIT 5 (ANIMALS & PLANTS) ---
  const level1JadidUnit5 = [
      {
          title: "الحيوانات",
          icon: PawPrint,
          colorTheme: "bg-lime-500",
          borderColor: "border-lime-600",
          shadowColor: "shadow-lime-200",
          lessons: [
               { id: 1, title: "حيوانات تزحف، تقفز، تعوم، وتطير", icon: Move },
               { id: 2, title: "حيوانات لاحمة وحيوانات عاشبة", icon: Bone },
               { id: 3, title: "حيوانات ولودة وحيوانات بيوضة", icon: PawPrint },
          ]
      },
      {
          title: "النباتات",
          icon: Sprout,
          colorTheme: "bg-emerald-500",
          borderColor: "border-emerald-600",
          shadowColor: "shadow-emerald-200",
          lessons: [
               { id: 4, title: "أوساط عيش النباتات", icon: Trees },
               { id: 5, title: "أجزاء النبات: جذر، ساق، ورقة", icon: Sprout },
               { id: 6, title: "أنواع الأوراق والأزهار والثمار", icon: Flower },
          ]
      },
      {
          title: "دورة الحياة",
          icon: RefreshCw,
          colorTheme: "bg-teal-500",
          borderColor: "border-teal-600",
          shadowColor: "shadow-teal-200",
          lessons: [
               { id: 7, title: "مراحل نمو الحيوان", icon: Activity },
               { id: 8, title: "مراحل نمو النبات", icon: Sprout },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-JADID LEVEL 1 UNIT 6 (PHYSICAL PHENOMENA) ---
  const level1JadidUnit6 = [
      {
          title: "الزمن والفصول",
          icon: Clock,
          colorTheme: "bg-purple-500",
          borderColor: "border-purple-600",
          shadowColor: "shadow-purple-200",
          lessons: [
               { id: 1, title: "أيام الأسبوع وتعاقبها", icon: Clock },
               { id: 2, title: "فصول السنة: الخريف والشتاء", icon: CloudRain },
               { id: 3, title: "فصول السنة: الربيع والصيف", icon: Sun },
          ]
      },
      {
          title: "المادة والطاقة",
          icon: Zap,
          colorTheme: "bg-fuchsia-500",
          borderColor: "border-fuchsia-600",
          shadowColor: "shadow-fuchsia-200",
          lessons: [
               { id: 4, title: "أجسام صلبة وأجسام سائلة", icon: Box },
               { id: 5, title: "كيف أحرك الأجسام؟ (دفع/جذب)", icon: Move },
               { id: 6, title: "مصادر الضوء والحرارة", icon: Lightbulb },
          ]
      },
      {
          title: "مشروع تكنولوجي",
          icon: PenTool,
          colorTheme: "bg-pink-500",
          borderColor: "border-pink-600",
          shadowColor: "shadow-pink-200",
          lessons: [
               { id: 7, title: "صنع لعبة دوارة (طاحونة هواء)", icon: Wind },
               { id: 8, title: "استخدام المغناطيس", icon: Magnet },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-ASASI LEVEL 1 UNIT 1 (SENSES) ---
  const level1AsasiUnit1 = [
      {
          title: "الحواس الخمس",
          icon: Fingerprint,
          colorTheme: "bg-lime-500",
          borderColor: "border-lime-600",
          shadowColor: "shadow-lime-200",
          lessons: [
               { id: 1, title: "حاسة اللمس", icon: Fingerprint },
               { id: 2, title: "حاسة الشم", icon: Wind },
               { id: 3, title: "حاسة الذوق", icon: Utensils },
          ]
      },
      {
          title: "التمييز بالحواس",
          icon: Eye,
          colorTheme: "bg-emerald-500",
          borderColor: "border-emerald-600",
          shadowColor: "shadow-emerald-200",
          lessons: [
               { id: 4, title: "حاسة البصر", icon: Eye },
               { id: 5, title: "حاسة السمع", icon: Ear },
               { id: 6, title: "تكامل الحواس", icon: Brain },
          ]
      },
      {
          title: "وقاية الحواس",
          icon: ShieldCheck,
          colorTheme: "bg-green-500",
          borderColor: "border-green-600",
          shadowColor: "shadow-green-200",
          lessons: [
               { id: 7, title: "نظافة الجسم والحواس", icon: GlassWater },
               { id: 8, title: "حماية الحواس من الأخطار", icon: ShieldCheck },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-ASASI LEVEL 1 UNIT 2 (MOVEMENT) ---
  const level1AsasiUnit2 = [
      {
          title: "الحركة والتنقل",
          icon: Move,
          colorTheme: "bg-orange-500",
          borderColor: "border-orange-600",
          shadowColor: "shadow-orange-200",
          lessons: [
               { id: 1, title: "كيف أتنقل؟ (المشي والجري)", icon: Footprints },
               { id: 2, title: "كيف أتنقل؟ (القفز والعوم)", icon: Activity },
               { id: 3, title: "أعضاء الحركة", icon: Bone },
          ]
      },
      {
          title: "التموضع في المكان",
          icon: Map,
          colorTheme: "bg-amber-500",
          borderColor: "border-amber-600",
          shadowColor: "shadow-amber-200",
          lessons: [
               { id: 4, title: "فوق، تحت، أمام، وراء", icon: MousePointerClick },
               { id: 5, title: "يمين، يسار", icon: Compass },
               { id: 6, title: "أحدد موقعي", icon: Map },
          ]
      },
      {
          title: "سلامة الجسم",
          icon: ShieldCheck,
          colorTheme: "bg-red-500",
          borderColor: "border-red-600",
          shadowColor: "shadow-red-200",
          lessons: [
               { id: 7, title: "أحافظ على سلامتي أثناء الحركة", icon: ShieldCheck },
               { id: 8, title: "حركات رياضية مفيدة", icon: HeartPulse },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-ASASI LEVEL 1 UNIT 3 (NUTRITION & BREATHING) ---
  const level1AsasiUnit3 = [
      {
          title: "التنفس",
          icon: Wind,
          colorTheme: "bg-sky-500",
          borderColor: "border-sky-600",
          shadowColor: "shadow-sky-200",
          lessons: [
               { id: 1, title: "الشهيق والزفير", icon: Activity },
               { id: 2, title: "أتنفس الهواء النقي", icon: Wind },
               { id: 3, title: "مخاطر تلوث الهواء", icon: CloudSun },
          ]
      },
      {
          title: "التغذية",
          icon: Apple,
          colorTheme: "bg-cyan-500",
          borderColor: "border-cyan-600",
          shadowColor: "shadow-cyan-200",
          lessons: [
               { id: 4, title: "مصادر الأغذية المتنوعة", icon: Apple },
               { id: 5, title: "الماء ضروري للحياة", icon: GlassWater },
               { id: 6, title: "الوجبات اليومية", icon: Clock },
          ]
      },
      {
          title: "الصحة والنمو",
          icon: HeartPulse,
          colorTheme: "bg-blue-500",
          borderColor: "border-blue-600",
          shadowColor: "shadow-blue-200",
          lessons: [
               { id: 7, title: "النظافة الغذائية", icon: ShieldCheck },
               { id: 8, title: "أغذية تقوي جسمي", icon: HeartPulse },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-ASASI LEVEL 1 UNIT 4 (WATER & NATURE) ---
  const level1AsasiUnit4 = [
      {
          title: "الماء",
          icon: Droplets,
          colorTheme: "bg-indigo-500",
          borderColor: "border-indigo-600",
          shadowColor: "shadow-indigo-200",
          lessons: [
               { id: 1, title: "مصادر الماء", icon: Globe },
               { id: 2, title: "استعمالات الماء", icon: HandHelping },
               { id: 3, title: "أحافظ على الماء", icon: ShieldCheck },
          ]
      },
      {
          title: "الطبيعة",
          icon: Trees,
          colorTheme: "bg-violet-500",
          borderColor: "border-violet-600",
          shadowColor: "shadow-violet-200",
          lessons: [
               { id: 4, title: "مكونات الطبيعة (أرض، سماء، ماء)", icon: Mountain },
               { id: 5, title: "التربة والصخور", icon: Globe },
               { id: 6, title: "نظافة المحيط", icon: RefreshCw },
          ]
      },
      {
          title: "الطقس والفصول",
          icon: CloudRain,
          colorTheme: "bg-fuchsia-500",
          borderColor: "border-fuchsia-600",
          shadowColor: "shadow-fuchsia-200",
          lessons: [
               { id: 7, title: "الجو مشمس، ممطر، غائم", icon: CloudSun },
               { id: 8, title: "فصول السنة", icon: Sun },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-ASASI LEVEL 1 UNIT 5 (ANIMALS & PLANTS) ---
  const level1AsasiUnit5 = [
      {
          title: "الحيوانات",
          icon: PawPrint,
          colorTheme: "bg-pink-500",
          borderColor: "border-pink-600",
          shadowColor: "shadow-pink-200",
          lessons: [
               { id: 1, title: "أوساط عيش الحيوانات", icon: Globe },
               { id: 2, title: "نظام غذائي عند الحيوانات", icon: Bone },
               { id: 3, title: "التنقل عند الحيوانات", icon: Rabbit },
          ]
      },
      {
          title: "النباتات",
          icon: Sprout,
          colorTheme: "bg-rose-500",
          borderColor: "border-rose-600",
          shadowColor: "shadow-rose-200",
          lessons: [
               { id: 4, title: "أجزاء النبات", icon: Sprout },
               { id: 5, title: "أنواع النباتات", icon: Trees },
               { id: 6, title: "النباتات تحتاج للماء", icon: Droplets },
          ]
      },
      {
          title: "التكاثر والنمو",
          icon: Baby,
          colorTheme: "bg-emerald-500",
          borderColor: "border-emerald-600",
          shadowColor: "shadow-emerald-200",
          lessons: [
               { id: 7, title: "نمو الحيوان", icon: Activity },
               { id: 8, title: "نمو النبات", icon: Flower },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-ASASI LEVEL 1 UNIT 6 (MATTER & ENERGY) ---
  const level1AsasiUnit6 = [
      {
          title: "المادة",
          icon: Box,
          colorTheme: "bg-slate-500",
          borderColor: "border-slate-600",
          shadowColor: "shadow-slate-200",
          lessons: [
               { id: 1, title: "الأجسام الصلبة والسائلة", icon: Box },
               { id: 2, title: "الأجسام اللينة والقاسية", icon: Hammer },
               { id: 3, title: "الأجسام الساخنة والباردة", icon: Thermometer },
          ]
      },
      {
          title: "الضوء والظلال",
          icon: Sun,
          colorTheme: "bg-yellow-500",
          borderColor: "border-yellow-600",
          shadowColor: "shadow-yellow-200",
          lessons: [
               { id: 4, title: "مصادر الضوء", icon: Lightbulb },
               { id: 5, title: "الظل والنور", icon: Sun },
               { id: 6, title: "النهار والليل", icon: CloudSun },
          ]
      },
      {
          title: "القوة والحركة",
          icon: Zap,
          colorTheme: "bg-orange-500",
          borderColor: "border-orange-600",
          shadowColor: "shadow-orange-200",
          lessons: [
               { id: 7, title: "تحريك الأجسام (دفع/جذب)", icon: Move },
               { id: 8, title: "الأجسام الثقيلة والخفيفة", icon: Scale },
               { id: 9, title: "تقويم ودعم", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-MUKHTAR LEVEL 2 UNIT 1 ---
  const level2MukhtarUnit1 = [
      {
          title: "صحة الإنسان (1)",
          icon: Fingerprint,
          colorTheme: "bg-lime-500",
          borderColor: "border-lime-600",
          shadowColor: "shadow-lime-200",
          lessons: [
               { id: 1, title: "حاسة اللمس", icon: Fingerprint },
               { id: 2, title: "الساخن والبارد", icon: Thermometer },
               { id: 3, title: "بالسمع أميز الأصوات", icon: Ear },
          ]
      },
      {
          title: "اكتشاف المحيط بالأصوات",
          icon: Volume2,
          colorTheme: "bg-emerald-500",
          borderColor: "border-emerald-600",
          shadowColor: "shadow-emerald-200",
          lessons: [
               { id: 4, title: "اختلاف الاصوات", icon: AudioLines },
               { id: 5, title: "حواسي في خدمة لاكتشاف ما حولي", icon: SearchCheck },
               { id: 6, title: "حواسي تحفظني من الأخطار", icon: ShieldCheck },
          ]
      },
      {
          title: "وقاية الحواس وتقويم",
          icon: HeartPulse,
          colorTheme: "bg-green-500",
          borderColor: "border-green-600",
          shadowColor: "shadow-green-200",
          lessons: [
               { id: 7, title: "وقاية الحواس (1)", icon: HeartPulse },
               { id: 8, title: "وقاية الحواس (2)", icon: PlusCircle },
               { id: 9, title: "تقويم ودعم التعلمات", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-MUFID LEVEL 2 UNIT 1 (SENSES) ---
  const level2MufidUnit1 = [
      {
          title: "استكشاف الحواس",
          icon: Fingerprint,
          colorTheme: "bg-cyan-500",
          borderColor: "border-cyan-600",
          shadowColor: "shadow-cyan-200",
          lessons: [
               { id: 1, title: "حاسة اللمس", icon: Fingerprint },
               { id: 2, title: "الساخن والبارد", icon: Thermometer },
               { id: 3, title: "بالسمع أميز الأصوات", icon: Ear },
          ]
      },
      {
          title: "وظائف الحواس وتمييز الأصوات",
          icon: Brain,
          colorTheme: "bg-violet-500",
          borderColor: "border-violet-600",
          shadowColor: "shadow-violet-200",
          lessons: [
               { id: 4, title: "اختلاف الاصوات", icon: Volume2 },
               { id: 5, title: "حواسي في خدمة لاكتشاف ما حولي", icon: SearchCheck },
               { id: 6, title: "حواسي تحفظني من الأخطار", icon: ShieldCheck },
          ]
      },
      {
          title: "صحة الحواس وتقويم",
          icon: HeartPulse,
          colorTheme: "bg-rose-500",
          borderColor: "border-rose-600",
          shadowColor: "shadow-rose-200",
          lessons: [
               { id: 7, title: "وقاية الحواس (1)", icon: HeartPulse },
               { id: 8, title: "وقاية الحواس (2)", icon: PlusCircle },
               { id: 9, title: "تقويم ودعم التعلمات", icon: ClipboardCheck },
          ]
      }
  ];

  // --- DATA FOR AL-MUFID LEVEL 2 UNIT 2 (Health & Movement) ---
  const level2MufidUnit2 = [
    {
      title: "المفاصل والحركة",
      icon: Activity, 
      colorTheme: "bg-sky-500",
      borderColor: "border-sky-600",
      shadowColor: "shadow-sky-200",
      lessons: [
        { id: 1, title: "كيف أكتشف مفاصل جسمي", icon: SearchCheck },
        { id: 2, title: "ما دور المفاصل بالنسبة لجسمي", icon: Activity },
        { id: 3, title: "ما دور الرياضة في الحفاظ على صحة المفاصل", icon: HeartPulse },
      ]
    },
    {
      title: "صحة الأسنان",
      icon: Smile,
      colorTheme: "bg-indigo-500",
      borderColor: "border-indigo-600",
      shadowColor: "shadow-indigo-200",
      lessons: [
        { id: 4, title: "ما أنواع أسناني وما وظائفها", icon: Smile },
        { id: 5, title: "كيف أحافظ على صحة أسناني؟", icon: ShieldCheck },
        { id: 6, title: "أضع خطة وأصنع طقم أسنان", icon: PenTool },
      ]
    },
    {
      title: "التغذية والتقويم",
      icon: Apple,
      colorTheme: "bg-emerald-500",
      borderColor: "border-emerald-600",
      shadowColor: "shadow-emerald-200",
      lessons: [
        { id: 7, title: "ما أهمية نظافة الأغذية لصحة الجسم ؟", icon: Utensils },
        { id: 8, title: "كيف أنظم واحترم أوقات الأكل ؟", icon: Clock },
        { id: 9, title: "تقويم ودعم التعلمات", icon: ClipboardCheck },
      ]
    }
  ];

  // --- DATA FOR AL-MUFID LEVEL 2 UNIT 3 (Sound & Forces) ---
  const level2MufidUnit3 = [
    {
      title: "الصوت وخصائصه",
      icon: Volume2,
      colorTheme: "bg-fuchsia-500",
      borderColor: "border-fuchsia-600",
      shadowColor: "shadow-fuchsia-200",
      lessons: [
        { id: 1, title: "كيف ينتج الصوت وما هي خاصياته؟", icon: Music },
        { id: 2, title: "ما هي أوساط انتشار الصوت؟", icon: Wind },
        { id: 3, title: "ما علاقة الصوت بحاسة السمع ؟", icon: Ear },
      ]
    },
    {
      title: "المشروع والقوة",
      icon: PenTool,
      colorTheme: "bg-orange-500",
      borderColor: "border-orange-600",
      shadowColor: "shadow-orange-200",
      lessons: [
        { id: 4, title: "أضع خطة وأصنع هاتفا", icon: PenTool },
        { id: 5, title: "كيف أكتشف مفعول القوة ؟", icon: Hammer },
        { id: 6, title: "كيف أكتشف مفعول القوة (تتمة)", icon: PlusCircle },
      ]
    },
    {
      title: "الحركة وأنواع القوى",
      icon: Move,
      colorTheme: "bg-blue-500",
      borderColor: "border-blue-600",
      shadowColor: "shadow-blue-200",
      lessons: [
        { id: 7, title: "كيف يمكن تغيير حركة جسم ؟", icon: RefreshCw },
        { id: 8, title: "كيف أتعرف أنواع القوى ؟", icon: Magnet },
        { id: 9, title: "تقويم ودعم التعلمات", icon: ClipboardCheck },
      ]
    }
  ];

  // --- DATA FOR LEVEL 3 UNITS (Existing) ---
  const unit1Sections = [
    {
      title: "تنفس الإنسان",
      icon: Wind,
      colorTheme: "bg-sky-500",
      borderColor: "border-sky-600",
      shadowColor: "shadow-sky-200",
      lessons: [
        { id: 1, title: "الحركات التنفسية", icon: Wind },
        { id: 2, title: "أعضاء الجهاز التنفسي", icon: Activity },
        { id: 3, title: "تأثير التلوث على التنفس", icon: AlertIcon },
      ]
    },
    {
      title: "تغذية الإنسان",
      icon: Utensils,
      colorTheme: "bg-orange-500",
      borderColor: "border-orange-600",
      shadowColor: "shadow-orange-200",
      lessons: [
        { id: 4, title: "مصادر الأغذية", icon: Utensils },
        { id: 5, title: "الواجبة الغذائية المتوازنة", icon: Apple },
        { id: 6, title: "أضرار سوء التغذية", icon: AlertIcon },
      ]
    },
    {
      title: "صحة الإنسان",
      icon: HeartPulse,
      colorTheme: "bg-emerald-500",
      borderColor: "border-emerald-600",
      shadowColor: "shadow-emerald-200",
      lessons: [
        { id: 7, title: "أهمية النوم والراحة", icon: Bed },
        { id: 8, title: "الرياضة والصحة", icon: Activity },
        { id: 9, title: "النظافة الشخصية", icon: HeartPulse },
      ]
    }
  ];

  const unit2Sections = [
    {
      title: "خاصيات المادة",
      icon: Box,
      colorTheme: "bg-indigo-500",
      borderColor: "border-indigo-600",
      shadowColor: "shadow-indigo-200",
      lessons: [
        { id: 1, title: "الخاصيات الفيزيائية للمادة", icon: Box },
        { id: 2, title: "قياس الكتلة والحجم", icon: Scale },
        { id: 3, title: "درجة الحرارة والحرارة", icon: Thermometer },
      ]
    },
    {
      title: "الخلائط والذوبان",
      icon: FlaskConical,
      colorTheme: "bg-amber-500",
      borderColor: "border-amber-600",
      shadowColor: "shadow-amber-200",
      lessons: [
        { id: 4, title: "الخلائط: متجانسة وغير متجانسة", icon: Droplets },
        { id: 5, title: "فصل مكونات الخليط", icon: Filter },
        { id: 6, title: "الذوبان في الماء", icon: FlaskConical },
      ]
    },
    {
      title: "المغانط",
      icon: Magnet,
      colorTheme: "bg-rose-500",
      borderColor: "border-rose-600",
      shadowColor: "shadow-rose-200",
      lessons: [
        { id: 7, title: "المغناطيس وجذب المواد", icon: Magnet },
        { id: 8, title: "قطبا المغناطيس", icon: Compass },
        { id: 9, title: "المجال المغناطيسي", icon: Zap },
      ]
    }
  ];

  const unit3Sections = [
    {
      title: "خاصيات الكائنات الحية",
      icon: PawPrint,
      colorTheme: "bg-orange-500",
      borderColor: "border-orange-600",
      shadowColor: "shadow-orange-200",
      lessons: [
        { id: 1, title: "الخصائص المشتركة للحيوانات", icon: PawPrint },
        { id: 2, title: "الأنظمة الغذائية (عاشب/لاحم)", icon: Utensils },
        { id: 3, title: "النمو عند الحيوانات", icon: Activity },
      ]
    },
    {
      title: "خاصيات الكائنات وتفاعلها مع البيئة",
      icon: SearchCheck,
      colorTheme: "bg-blue-500",
      borderColor: "border-blue-600",
      shadowColor: "shadow-blue-200",
      lessons: [
        { id: 4, title: "التنقل عند الحيوانات", icon: Bug },
        { id: 5, title: "السلاسل الغذائية", icon: Droplets },
        { id: 6, title: "التكيف مع الوسط البيئي", icon: Bird },
      ]
    },
    {
      title: "خصائص النباتات وتفاعلها مع البيئة",
      icon: Leaf,
      colorTheme: "bg-green-500",
      borderColor: "border-green-600",
      shadowColor: "shadow-green-200",
      lessons: [
        { id: 7, title: "أجزاء النبات الرئيسية", icon: Sprout },
        { id: 8, title: "أنواع النباتات في الطبيعة", icon: Trees },
        { id: 9, title: "دورة حياة النبات", icon: Flower },
      ]
    }
  ];

  const unit4Sections = [
    {
      title: "الحرارة",
      icon: Flame,
      colorTheme: "bg-red-500",
      borderColor: "border-red-600",
      shadowColor: "shadow-red-200",
      lessons: [
        { id: 1, title: "مصادر الحرارة", icon: Flame },
        { id: 2, title: "انتشار الحرارة", icon: Thermometer },
        { id: 3, title: "المحرار ودرجة الحرارة", icon: Sun },
      ]
    },
    {
      title: "الضوء",
      icon: Lightbulb,
      colorTheme: "bg-yellow-500",
      borderColor: "border-yellow-600",
      shadowColor: "shadow-yellow-200",
      lessons: [
        { id: 4, title: "مصادر الضوء", icon: Lightbulb },
        { id: 5, title: "تكون الظلال", icon: Sun },
        { id: 6, title: "أجسام شفافة وأجسام معتمة", icon: Zap },
      ]
    },
    {
      title: "القوى",
      icon: Move,
      colorTheme: "bg-purple-500",
      borderColor: "border-purple-600",
      shadowColor: "shadow-purple-200",
      lessons: [
        { id: 7, title: "مفهوم القوة والحركة", icon: Move },
        { id: 8, title: "النابض وتأثيره", icon: MousePointerClick },
        { id: 9, title: "الجاذبية والأجسام", icon: Anchor },
      ]
    }
  ];

  const unit5Sections = [
    {
      title: "دورة حياة الحيوانات",
      icon: Rabbit,
      colorTheme: "bg-pink-500",
      borderColor: "border-pink-600",
      shadowColor: "shadow-pink-200",
      lessons: [
        { id: 1, title: "مراحل دورة حياة الفراشة", icon: Bug },
        { id: 2, title: "دورة حياة الضفدع", icon: Activity },
        { id: 3, title: "دورة حياة الدجاجة", icon: Bird },
        { id: 4, title: "التكاثر عند الحيوانات", icon: RefreshCw },
      ]
    },
    {
      title: "دورة حياة النباتات",
      icon: Sprout,
      colorTheme: "bg-lime-500",
      borderColor: "border-lime-600",
      shadowColor: "shadow-lime-200",
      lessons: [
        { id: 5, title: "مراحل إنبات البذور", icon: Sprout },
        { id: 6, title: "دورة حياة شجرة مثمرة", icon: Trees },
        { id: 7, title: "أجزاء الزهرة ودورها", icon: Flower },
        { id: 8, title: "من الزهرة إلى الثمرة", icon: Apple },
      ]
    },
    {
      title: "أنشطة التقويم والدعم",
      icon: ClipboardCheck,
      colorTheme: "bg-slate-500",
      borderColor: "border-slate-600",
      shadowColor: "shadow-slate-200",
      lessons: [
        { id: 9, title: "أنشطة توليفية وتقويمية", icon: ClipboardCheck },
      ]
    }
  ];

  const unit6Sections = [
    {
      title: "خصائص الأرض وتغيراتها",
      icon: Globe,
      colorTheme: "bg-amber-700",
      borderColor: "border-amber-800",
      shadowColor: "shadow-amber-400",
      lessons: [
        { id: 1, title: "الماء وسطح الأرض", icon: Droplets },
        { id: 2, title: "الصخور والحصى", icon: Mountain },
        { id: 3, title: "مصادر المياه الجارية", icon: Globe },
      ]
    },
    {
      title: "الشمس من حولنا",
      icon: Sun,
      colorTheme: "bg-yellow-500",
      borderColor: "border-yellow-600",
      shadowColor: "shadow-yellow-200",
      lessons: [
        { id: 4, title: "المجموعة الشمسية", icon: Sun },
        { id: 5, title: "تعاقب الليل والنهار", icon: CloudSun },
        { id: 6, title: "دوران الأرض", icon: RefreshCw },
      ]
    },
    {
      title: "الطقس والمناخ والتقويم",
      icon: CloudSun,
      colorTheme: "bg-sky-500",
      borderColor: "border-sky-600",
      shadowColor: "shadow-sky-200",
      lessons: [
        { id: 7, title: "النشرة الجوية", icon: CloudSun },
        { id: 8, title: "عناصر الطقس", icon: Thermometer },
        { id: 9, title: "أنشطة الدعم والتقويم", icon: ClipboardCheck },
      ]
    }
  ];

  // Default assignment with explicit type to fix type incompatibility issues between Lucide icons and custom functional components
  let activeSections: {
      title: string;
      icon: any;
      colorTheme: string;
      borderColor: string;
      shadowColor: string;
      lessons: { id: number; title: string; icon: any, resourceType?: string, downloadUrl?: string }[];
  }[] = unit1Sections;
  let subTitle = "وظائف الربط والاقتيات";

  // Logic to select the correct sections and subtitle
  if (module.id === 9221) {
      activeSections = level2MufidUnit1;
      subTitle = "صحة الإنسان 1";
  } else if (module.id === 9222) {
      activeSections = level2MufidUnit2;
      subTitle = "صحة الإنسان 2";
  } else if (module.id === 9223) {
      activeSections = level2MufidUnit3;
      subTitle = "الصوت والحركة";
  } else if (module.id === 9211) {
      activeSections = level2MukhtarUnit1;
      subTitle = "صحة الإنسان 1 (المختار)";
  } else if (module.id === 9011) {
      // Fadaa Level 1 Unit 1
      activeSections = level1FadaaUnit1;
      subTitle = "الحواس الخمس واكتشاف المحيط";
  } else if (module.id === 9021) {
      // Al-Wadih Level 1 Unit 1
      activeSections = level1WadihUnit1;
      subTitle = "الحواس واكتشاف المحيط (الواضح)";
  } else if (module.id === 9022) {
      // Al-Wadih Level 1 Unit 2
      activeSections = level1WadihUnit2;
      subTitle = "الحركة والتنقل (الواضح)";
  } else if (module.id === 9023) {
      // Al-Wadih Level 1 Unit 3
      activeSections = level1WadihUnit3;
      subTitle = "التغذية والتنفس (الواضح)";
  } else if (module.id === 9024) {
      // Al-Wadih Level 1 Unit 4
      activeSections = level1WadihUnit4;
      subTitle = "الماء والطبيعة (الواضح)";
  } else if (module.id === 9025) {
      // Al-Wadih Level 1 Unit 5
      activeSections = level1WadihUnit5;
      subTitle = "نمو وتكاثر الكائنات الحية (الواضح)";
  } else if (module.id === 9026) {
      // Al-Wadih Level 1 Unit 6
      activeSections = level1WadihUnit6;
      subTitle = "المادة والطاقة (الواضح)";
  } else if (module.id === 9031) {
      // Al-Jadid Level 1 Unit 1
      activeSections = level1JadidUnit1;
      subTitle = "الحواس (الجديد)";
  } else if (module.id === 9032) {
      // Al-Jadid Level 1 Unit 2
      activeSections = level1JadidUnit2;
      subTitle = "الحركة والتنقل (الجديد)";
  } else if (module.id === 9033) {
      // Al-Jadid Level 1 Unit 3
      activeSections = level1JadidUnit3;
      subTitle = "التغذية والتنفس (الجديد)";
  } else if (module.id === 9034) {
      // Al-Jadid Level 1 Unit 4
      activeSections = level1JadidUnit4;
      subTitle = "الماء والطبيعة (الجديد)";
  } else if (module.id === 9035) {
      // Al-Jadid Level 1 Unit 5
      activeSections = level1JadidUnit5;
      subTitle = "الحيوانات والنباتات (الجديد)";
  } else if (module.id === 9036) {
      // Al-Jadid Level 1 Unit 6
      activeSections = level1JadidUnit6;
      subTitle = "الظواهر الطبيعية (الجديد)";
  } else if (module.id === 9041) {
      // Al-Asasi Level 1 Unit 1
      activeSections = level1AsasiUnit1;
      subTitle = "الحواس (الأساسي)";
  } else if (module.id === 9042) {
      // Al-Asasi Level 1 Unit 2
      activeSections = level1AsasiUnit2;
      subTitle = "الحركة والتنقل (الأساسي)";
  } else if (module.id === 9043) {
      // Al-Asasi Level 1 Unit 3
      activeSections = level1AsasiUnit3;
      subTitle = "التغذية والتنفس (الأساسي)";
  } else if (module.id === 9044) {
      // Al-Asasi Level 1 Unit 4
      activeSections = level1AsasiUnit4;
      subTitle = "الماء والطبيعة (الأساسي)";
  } else if (module.id === 9045) {
      // Al-Asasi Level 1 Unit 5
      activeSections = level1AsasiUnit5;
      subTitle = "الحيوانات والنباتات (الأساسي)";
  } else if (module.id === 9046) {
      // Al-Asasi Level 1 Unit 6
      activeSections = level1AsasiUnit6;
      subTitle = "المادة والطاقة (الأساسي)";
  } else if (module.id === 5011) {
      // Life Skills Level 1 Unit 1
      activeSections = level1LifeSkillsUnit1;
      subTitle = "علاقتي بذاتي وبالآخرين";
  } else if (module.id === 5012) {
      // Life Skills Level 1 Unit 2
      activeSections = level1LifeSkillsUnit2;
      subTitle = "حياتي المدرسية والعيش المشترك";
  } else if (module.id === 5013) {
      // Life Skills Level 1 Unit 3
      activeSections = level1LifeSkillsUnit3;
      subTitle = "السلامة والوقاية من المخاطر";
  } else if (module.id === 5014) {
      // Life Skills Level 1 Unit 4
      activeSections = level1LifeSkillsUnit4;
      subTitle = "الصحة والتغذية والنظافة";
  } else if (module.id === 5015) {
      // Life Skills Level 1 Unit 5
      activeSections = level1LifeSkillsUnit5;
      subTitle = "البيئة والمواطنة";
  } else if (module.id === 5016) {
      // Life Skills Level 1 Unit 6
      activeSections = level1LifeSkillsUnit6;
      subTitle = "المال، التكنولوجيا، وحب الوطن";
  } else if (module.id === 9411) {
      // Fadaa Level 4 Unit 1
      activeSections = level4FadaaUnit1;
      subTitle = "صحة الإنسان والبيئة";
  } else if (module.id === 9412) {
      // Fadaa Level 4 Unit 2
      activeSections = level4FadaaUnit2;
      subTitle = "خصائص المادة والضوء";
  } else if (module.id === 9413) {
      // Fadaa Level 4 Unit 3
      activeSections = level4FadaaUnit3;
      subTitle = "الكهرباء";
  } else if (module.id === 9414) {
      // Fadaa Level 4 Unit 4
      activeSections = level4FadaaUnit4;
      subTitle = "القوى والطاقة";
  } else if (module.id === 9415) {
      // Fadaa Level 4 Unit 5
      activeSections = level4FadaaUnit5;
      subTitle = "صفات الكائنات الحية ووظائفها";
  } else if (module.id === 9416) {
      // Fadaa Level 4 Unit 6
      activeSections = level4FadaaUnit6;
      subTitle = "الأرض والفضاء";
  } else if (module.id === 9421) {
      // Al-Munir Level 4 Unit 1
      activeSections = level4MunirUnit1;
      subTitle = "صحة الإنسان والتفاعل مع البيئة";
  } else if (module.id === 9422) {
      // Al-Munir Level 4 Unit 2
      activeSections = level4MunirUnit2;
      subTitle = "تصنيف المادة وخصائصها";
  } else if (module.id === 9423) {
      // Al-Munir Level 4 Unit 3
      activeSections = level4MunirUnit3;
      subTitle = "دورات الحياة والتوالد والوراثة";
  } else if (module.id === 9424) {
      // Al-Munir Level 4 Unit 4
      activeSections = level4MunirUnit4;
      subTitle = "أشكال وطرق نقل الطاقة";
  } else if (module.id === 9425) {
      // Al-Munir Level 4 Unit 5
      activeSections = level4MunirUnit5;
      subTitle = "الموارد الطبيعية – الأرض والفضاء";
  } else if (module.id === 9426) {
      // Al-Munir Level 4 Unit 6
      activeSections = level4MunirUnit6;
      subTitle = "الأرض ومواردها (المنير في النشاط العلمي)";
  } else if (module.id === 9611) {
      // Fadaa Level 6 Unit 1
      activeSections = level6FadaaUnit1;
      subTitle = "المادة (فضاء النشاط العلمي)";
  } else if (module.id === 9612) {
      // Fadaa Level 6 Unit 2
      activeSections = level6FadaaUnit2;
      subTitle = "الطاقة (فضاء النشاط العلمي)";
  } else if (module.id === 9613) {
      // Fadaa Level 6 Unit 3
      activeSections = level6FadaaUnit3;
      subTitle = "الميكانيك والحركة (فضاء النشاط العلمي)";
  } else if (module.id === 9614) {
      // Fadaa Level 6 Unit 4
      activeSections = level6FadaaUnit4;
      subTitle = "الوسط الطبيعي (فضاء النشاط العلمي)";
  } else if (module.id === 9615) {
      // Fadaa Level 6 Unit 5
      activeSections = level6FadaaUnit5;
      subTitle = "الكائنات الحية (فضاء النشاط العلمي)";
  } else if (module.id === 9621) {
      // Al-Mufid Level 6 Unit 1
      activeSections = level6MufidUnit1;
      subTitle = "المادة (المفيد في النشاط العلمي)";
  } else if (module.id === 9622) {
      // Al-Mufid Level 6 Unit 2
      activeSections = level6MufidUnit2;
      subTitle = "الطاقة (المفيد في النشاط العلمي)";
  } else if (module.id === 9623) {
      // Al-Mufid Level 6 Unit 3
      activeSections = level6MufidUnit3;
      subTitle = "الميكانيك والحركة (المفيد في النشاط العلمي)";
  } else if (module.id === 9624) {
      // Al-Mufid Level 6 Unit 4
      activeSections = level6MufidUnit4;
      subTitle = "البيئة والوسط الطبيعي (المفيد في النشاط العلمي)";
  } else if (module.id === 9625) {
      // Al-Mufid Level 6 Unit 5
      activeSections = level6MufidUnit5;
      subTitle = "الإنسان والكائنات الحية (المفيد في النشاط العلمي)";
  } else if (module.id === 9631) {
      // Al-Tajdid Level 6 Unit 1
      activeSections = level6TajdidUnit1;
      subTitle = "المادة (التجديد في النشاط العلمي)";
  } else if (module.id === 9632) {
      // Al-Tajdid Level 6 Unit 2
      activeSections = level6TajdidUnit2;
      subTitle = "الطاقة (التجديد في النشاط العلمي)";
  } else if (module.id === 9633) {
      // Al-Tajdid Level 6 Unit 3
      activeSections = level6TajdidUnit3;
      subTitle = "الميكانيك والحركة (التجديد في النشاط العلمي)";
  } else if (module.id === 9634) {
      // Al-Tajdid Level 6 Unit 4
      activeSections = level6TajdidUnit4;
      subTitle = "البيئة والوسط الطبيعي (التجديد في النشاط العلمي)";
  } else if (module.id === 9635) {
      // Al-Tajdid Level 6 Unit 5
      activeSections = level6TajdidUnit5;
      subTitle = "الإنسان والكائنات الحية (التجديد في النشاط العلمي)";
  } else {
      // Fallback based on unit number
      if (activeUnit === 1) activeSections = unit1Sections;
      else if (activeUnit === 2) activeSections = unit2Sections;
      else if (activeUnit === 3) activeSections = unit3Sections;
      else if (activeUnit === 4) activeSections = unit4Sections;
      else if (activeUnit === 5) activeSections = unit5Sections;
      else if (activeUnit === 6) activeSections = unit6Sections;
  }

  const subjectName = (module.resourceId === 501) ? "المهارات الحياتية" : "النشاط العلمي";
  const iconName = (module.resourceId === 501) ? HeartHandshake : FlaskConical;
  const HeaderIcon = iconName;

  // Custom header for Fadaa Level 4
  const isFadaaLevel4 = module.resourceId === 941;
  const displayTitle = isFadaaLevel4 ? "الموارد الرقمية" : module.title;
  const displaySubTitle = isFadaaLevel4 ? `المستوى الرابع - ${subTitle}` : subTitle;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      
      {/* Header with 3D Styling */}
      <div className="mb-12 relative perspective-1000 z-20">
        <button 
            onClick={onBack}
            className="absolute -top-12 right-0 z-10 flex items-center gap-2 text-slate-600 hover:text-cyan-600 transition-colors font-bold text-sm bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow-sm border border-white/50"
        >
            <ArrowRight size={18} />
            <span>العودة للوحدات</span>
        </button>

        <div className="relative w-full transform transition-all duration-500 hover:scale-[1.01] hover:rotate-x-1 group">
            {/* Deep Shadow Blob */}
            <div className={`absolute -inset-4 ${module.colorClass} opacity-20 blur-3xl rounded-[4rem] group-hover:opacity-30 transition-opacity duration-500 animate-pulse`}></div>
            
            {/* Glass Box */}
            <div className="relative bg-gradient-to-br from-white/95 via-white/90 to-white/70 backdrop-blur-3xl border-2 border-white/80 rounded-[2.5rem] p-8 md:p-10 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] overflow-hidden">
                
                {/* Shine Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-white/30 opacity-80 pointer-events-none mix-blend-overlay"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-right">
                    {/* 3D Icon Box */}
                    <div className="relative shrink-0 perspective-500">
                        <div className={`
                            w-28 h-28 rounded-3xl ${module.colorClass} 
                            flex items-center justify-center text-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3)] 
                            transform rotate-[-5deg] group-hover:rotate-0 transition-transform duration-500 border-4 border-white/30
                        `}>
                            <HeaderIcon size={56} />
                        </div>
                    </div>

                    <div className="flex-1 space-y-3">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50/80 border border-slate-200/60 backdrop-blur-md text-sm font-black text-slate-600 shadow-sm">
                            <Sparkles size={14} className="text-amber-500 fill-amber-500" />
                            <span>{subjectName}</span>
                        </div>
                        
                        <h2 className="text-4xl md:text-6xl font-aref font-bold leading-tight tracking-wide drop-shadow-sm text-slate-800">
                            {displayTitle}
                        </h2>
                        
                        <p className="text-slate-500 font-aref text-xl md:text-2xl max-w-2xl opacity-90 leading-relaxed">
                           {displaySubTitle}
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Sections & Lessons Grid */}
      <div className="space-y-12 relative z-10">
        {activeSections.map((section, sectionIdx) => (
          <div key={sectionIdx} className="space-y-6">
             {/* Section Title */}
             <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                <div className={`p-2 rounded-lg ${section.colorTheme} text-white shadow-md`}>
                   <section.icon size={20} />
                </div>
                <h3 className="text-2xl font-black text-slate-700">{section.title}</h3>
             </div>

             {/* Lessons for this section */}
             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                 {section.lessons.map((lesson, lessonIdx) => (
                    <Lesson3DCard 
                       key={lessonIdx}
                       title={lesson.title}
                       Icon={lesson.icon}
                       colorTheme={section.colorTheme}
                       borderColor={section.borderColor}
                       resourceType={lesson.resourceType}
                       downloadUrl={lesson.downloadUrl}
                    />
                 ))}
             </div>
          </div>
        ))}
      </div>

    </div>
  );
};
