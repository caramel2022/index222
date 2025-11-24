
import React from 'react';
import { ArrowRight, Wind, Utensils, HeartPulse, Download, Activity, Apple, Bed, Box, Scale, Thermometer, FlaskConical, Droplets, Filter, Magnet, Zap, Compass, Leaf, Sprout, PawPrint, Bug, Bird, Flower, Trees, SearchCheck, Flame, Sun, Lightbulb, Move, Anchor, MousePointerClick, RefreshCw, ClipboardCheck, Globe, Mountain, CloudSun, Sparkles, Ear, Fingerprint, Volume2, ShieldCheck, PlusCircle, Brain, Smile, Clock, PenTool, Music, Hammer, AudioLines, Eye, Footprints, Bone, CloudRain, Plug, GlassWater, Rabbit, HandHelping, Snowflake, Baby, Map, Users, Wallet, TrafficCone, HeartHandshake, Stethoscope, ZapOff, Battery, Moon, Star, PlayCircle, MousePointer2, FileText, Microscope, BookOpen, Calendar } from 'lucide-react';
import { ModuleData } from '../types';

interface ScientificUnitViewProps {
  module: ModuleData;
  onBack: () => void;
}

// Helper Component for the 3D Card
interface Lesson3DCardProps {
  title: string;
  Icon: any;
  colorTheme: string;
  borderColor: string;
  resourceType?: string;
  downloadUrl?: string;
}

const Lesson3DCard: React.FC<Lesson3DCardProps> = ({ title, Icon, colorTheme, borderColor, resourceType, downloadUrl }) => {
    
    const handleClick = () => {
        if (downloadUrl && downloadUrl !== '#') {
            window.open(downloadUrl, '_blank');
        }
    };

    const hasLink = downloadUrl && downloadUrl !== '#';

    return (
        <div onClick={handleClick} className={`group relative w-full h-full min-h-[220px] perspective-1000 ${hasLink ? 'cursor-pointer' : 'cursor-default'}`}>
            <div className="relative w-full h-full transform transition-transform duration-300 ease-out group-hover:rotate-x-2 group-hover:-translate-y-2">
                
                {/* Depth/Side */}
                 <div className={`absolute inset-x-0 top-full h-4 rounded-b-2xl origin-top transform ${borderColor.replace('border-', 'bg-').replace('600', '700')}`}></div>

                 {/* Shadow */}
                 <div className="absolute -bottom-8 inset-x-4 h-6 bg-slate-900/10 blur-xl rounded-full transition-all duration-300 group-hover:scale-110"></div>

                {/* Card Face */}
                <div className={`
                    relative h-full w-full rounded-2xl overflow-hidden
                    bg-white border-2 ${borderColor}
                    flex flex-col items-center justify-between p-6 text-center
                    shadow-sm
                `}>
                    {/* Decorative Background */}
                     <div className={`absolute -top-12 -right-12 w-40 h-40 ${colorTheme} opacity-10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700`}></div>
                     <div className={`absolute -bottom-12 -left-12 w-32 h-32 ${colorTheme} opacity-10 rounded-full blur-2xl`}></div>

                    {/* Icon */}
                    <div className={`
                        w-16 h-16 rounded-2xl ${colorTheme} text-white
                        flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300
                    `}>
                        <Icon size={32} />
                    </div>

                    {/* Title */}
                    <div className="relative z-10 mt-4 flex-1 flex items-center justify-center">
                        <h3 className="text-lg font-black text-slate-800 leading-snug group-hover:text-cyan-700 transition-colors line-clamp-2">
                            {title}
                        </h3>
                    </div>
                    
                    {resourceType && <span className="text-xs text-slate-400 font-bold mb-2 block">{resourceType}</span>}

                    {/* Button */}
                     <div className={`mt-4 w-full py-2.5 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-colors ${hasLink ? `${colorTheme} text-white shadow-md` : 'bg-slate-100 text-slate-400'}`}>
                        <Download size={14} />
                        <span>{hasLink ? 'تحميل المورد' : 'قريباً'}</span>
                     </div>
                </div>
            </div>
        </div>
    );
};

export const ScientificUnitView: React.FC<ScientificUnitViewProps> = ({ module, onBack }) => {

    // Define content mapping based on Module ID
    const getLessons = (moduleId: number) => {
        // Fadaa Level 1 Unit 1 (ID 9011)
        if (moduleId === 9011) {
            return [
                {
                    id: 1,
                    title: "ألمس الاشياء",
                    icon: Fingerprint,
                    colorTheme: "bg-blue-500",
                    borderColor: "border-blue-200",
                    downloadUrl: "https://drive.google.com/file/d/1WgfRpxBNXdEkyRlKWQqt9PMpAWWZQB81/view?usp=sharing" 
                },
                {
                    id: 2,
                    title: "أبصر وأسمع",
                    icon: Ear,
                    colorTheme: "bg-purple-500",
                    borderColor: "border-purple-200",
                    downloadUrl: "https://docs.google.com/presentation/d/1AwDfBQAyBCBs67Hn64niAYjNAhNN6CRT/edit?slide=id.p1#slide=id.p1" 
                },
                {
                    id: 3,
                    title: "أتذوق وأشم",
                    icon: Utensils,
                    colorTheme: "bg-orange-500",
                    borderColor: "border-orange-200",
                    downloadUrl: "https://docs.google.com/presentation/d/1YxS40DcLXgy_kSMBAw07deI-PDPBi-ko/edit?slide=id.p1#slide=id.p1"
                },
                {
                    id: 4,
                    title: "كيف أصنع كتيبا؟",
                    icon: BookOpen,
                    colorTheme: "bg-emerald-500",
                    borderColor: "border-emerald-200",
                    downloadUrl: "https://docs.google.com/presentation/d/18dL-oOya-uHVL6YS-HDfReI5tyASWkUY/edit?usp=drive_link&ouid=100595899124922378936&rtpof=true&sd=true"
                }
            ];
        }

        // Fadaa Level 1 Unit 2 (ID 9012)
        if (moduleId === 9012) {
            return [
                {
                    id: 1,
                    title: "أستطيع أن أتحرك وأتنقل",
                    icon: Footprints,
                    colorTheme: "bg-rose-500",
                    borderColor: "border-rose-200",
                    downloadUrl: "https://docs.google.com/presentation/d/1inFsIthY5V-b1vsgnXQWBXV3KwdM5CP-/edit?usp=drive_link&ouid=100595899124922378936&rtpof=true&sd=true"
                },
                {
                    id: 2,
                    title: "أنا أتنفس",
                    icon: Wind,
                    colorTheme: "bg-green-500",
                    borderColor: "border-green-200",
                    downloadUrl: "https://docs.google.com/presentation/d/11XFqRbsIWm-BuZrIFEVmpP0TCzR01w0Z/edit?rtpof=true&sd=true"
                },
                {
                    id: 3,
                    title: "أنا أتغذى",
                    icon: Utensils,
                    colorTheme: "bg-amber-500",
                    borderColor: "border-amber-200",
                    downloadUrl: "https://docs.google.com/presentation/d/1lzMCOy6kWAfP6nGvKvgV9dMZ94ZDV3kw/edit?rtpof=true&sd=true"
                },
                {
                    id: 4,
                    title: "كيف أصنع بهلوانا متحركا ؟",
                    icon: Smile,
                    colorTheme: "bg-cyan-500",
                    borderColor: "border-cyan-200",
                    downloadUrl: "https://docs.google.com/presentation/d/1i5dw_0JTOBmdG2rs9Xu8hqOGLatBMCSS/edit"
                }
            ];
        }

        // Fadaa Level 1 Unit 3 (ID 9013)
        if (moduleId === 9013) {
            return [
                {
                    id: 1,
                    title: "جسمي ينمو",
                    icon: Activity,
                    colorTheme: "bg-rose-500",
                    borderColor: "border-rose-200",
                    downloadUrl: "https://docs.google.com/presentation/d/1ySx2i7nTkiEmXZf9sUjL4VoylCnjptC6/edit?rtpof=true&sd=true"
                },
                {
                    id: 2,
                    title: "صحتي في غذائي",
                    icon: Apple,
                    colorTheme: "bg-green-500",
                    borderColor: "border-green-200",
                    downloadUrl: "https://docs.google.com/presentation/d/1JEJkfYhuaR2P62-1gMNbsjFU-adRfTQB/edit?rtpof=true&sd=true"
                },
                {
                    id: 3,
                    title: "كيف اصنع سلة غذائية ؟",
                    icon: Box,
                    colorTheme: "bg-amber-500",
                    borderColor: "border-amber-200",
                    downloadUrl: "https://docs.google.com/presentation/d/1H7AfKNYOEdHTyYnHwwS3p0UYNIQWmBUl/edit?rtpof=true&sd=true"
                },
                {
                    id: 4,
                    title: "كيف أكون في صحة جيدة ؟",
                    icon: HeartPulse,
                    colorTheme: "bg-cyan-500",
                    borderColor: "border-cyan-200",
                    downloadUrl: "https://docs.google.com/presentation/d/1_QasSQh1EgGHc-PBRvNC4em3d1w7bnfe/edit?rtpof=true&sd=true"
                }
            ];
        }

        // Fadaa Level 1 Unit 4 (ID 9014)
        if (moduleId === 9014) {
             return [
                {
                    id: 1,
                    title: "الماء في حياتي",
                    icon: Droplets,
                    colorTheme: "bg-cyan-500",
                    borderColor: "border-cyan-200",
                    downloadUrl: "https://docs.google.com/presentation/d/10LeH8OT0FXcF6EVkHzPB_5uXHto9Qn0N/edit?rtpof=true&sd=true"
                },
                {
                    id: 2,
                    title: "النبات في محيطي",
                    icon: Sprout,
                    colorTheme: "bg-green-500",
                    borderColor: "border-green-200",
                    downloadUrl: "https://docs.google.com/presentation/d/1A94O4-Idm_Ql_NKYymnwVUmSehXHUITX/edit?rtpof=true&sd=true"
                },
                {
                    id: 3,
                    title: "كيف اصنع مفكرة فصول السنة ؟",
                    icon: Calendar,
                    colorTheme: "bg-amber-500",
                    borderColor: "border-amber-200",
                    downloadUrl: "https://docs.google.com/presentation/d/1fJ3pEwGMsfYQmlYg-uT601PfSt2imGYZ/edit?rtpof=true&sd=true"
                },
                {
                    id: 4,
                    title: "متى يأتي الربيع ؟",
                    icon: Flower,
                    colorTheme: "bg-rose-500",
                    borderColor: "border-rose-200",
                    downloadUrl: "https://docs.google.com/presentation/d/1Nn9QjUV-j2-ELObeoy2vJ9wQRHOP_iRp/edit?rtpof=true&sd=true"
                }
            ];
        }

        // Fadaa Level 1 Unit 5 (ID 9015)
        if (moduleId === 9015) {
             return [
                {
                    id: 1,
                    title: "الحيوانات تتغدى",
                    icon: Utensils,
                    colorTheme: "bg-green-500",
                    borderColor: "border-green-200",
                    downloadUrl: "https://docs.google.com/presentation/d/1PrMzrq5xZ5qIDXkevMYLGYHZgzYTNw-G/edit?usp=drive_link&ouid=100595899124922378936&rtpof=true&sd=true"
                },
                {
                    id: 2,
                    title: "الحيوانات تتنقل",
                    icon: PawPrint,
                    colorTheme: "bg-emerald-500",
                    borderColor: "border-emerald-200",
                    downloadUrl: "https://docs.google.com/presentation/d/1qXlOxS5OqUnVW4t5M1UoJgcvsPzCzdtp/edit?rtpof=true&sd=true"
                },
                {
                    id: 3,
                    title: "الحيوانات تنمو",
                    icon: Rabbit,
                    colorTheme: "bg-lime-500",
                    borderColor: "border-lime-200",
                    downloadUrl: "https://docs.google.com/presentation/d/1Un_opS1THPBg63gkyMkfwmgEKswSffif/edit?rtpof=true&sd=true"
                },
                {
                    id: 4,
                    title: "كيف أصنع مجسما لمزرعة ؟",
                    icon: Trees,
                    colorTheme: "bg-amber-500",
                    borderColor: "border-amber-200",
                    downloadUrl: "https://docs.google.com/presentation/d/1vhnVUPvdUmAEJ-CY8jjBssubY_Ee5227/edit?usp=drive_link&ouid=100595899124922378936&rtpof=true&sd=true"
                }
            ];
        }
        
        // Placeholder for other modules
        return [];
    };

    const lessons = getLessons(module.id);

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
             {/* Header */}
            <div className="mb-12 relative perspective-1000 z-20">
                <button 
                    onClick={onBack}
                    className="absolute -top-12 right-0 z-10 flex items-center gap-2 text-slate-600 hover:text-lime-600 transition-colors font-bold text-sm bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow-sm border border-white/50"
                >
                    <ArrowRight size={18} />
                    <span>العودة للوحدات</span>
                </button>

                <div className="relative w-full transform transition-all duration-500 hover:scale-[1.01] hover:rotate-x-1 group">
                    {/* Deep Shadow Blob */}
                    <div className={`absolute -inset-4 ${module.colorClass} opacity-20 blur-3xl rounded-[4rem] group-hover:opacity-30 transition-opacity duration-500 animate-pulse`}></div>
                    
                    {/* Header Card */}
                    <div className="relative bg-gradient-to-br from-lime-50 via-white to-white backdrop-blur-3xl border-2 border-white/80 rounded-[2.5rem] p-8 md:p-10 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] overflow-hidden">
                        
                        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-right">
                            {/* 3D Icon Box */}
                            <div className="relative shrink-0 perspective-500">
                                <div className={`
                                    w-28 h-28 rounded-3xl ${module.colorClass} 
                                    flex items-center justify-center text-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.2)] 
                                    transform rotate-[-5deg] group-hover:rotate-0 transition-transform duration-500 border-4 border-white/30
                                `}>
                                    <Microscope size={56} />
                                </div>
                            </div>

                            <div className="flex-1 space-y-3">
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lime-100/50 border border-lime-200/60 backdrop-blur-md text-sm font-black text-lime-700 shadow-sm">
                                    <Sparkles size={14} />
                                    <span>النشاط العلمي</span>
                                </div>
                                
                                <h2 className="text-4xl md:text-5xl font-aref font-bold leading-tight tracking-wide drop-shadow-sm text-slate-800">
                                    {module.title}
                                </h2>
                                
                                <p className="text-slate-500 font-aref text-xl md:text-2xl max-w-2xl opacity-90 leading-relaxed">
                                    استكشف دروس وموارد {module.title} بشكل تفاعلي
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Lessons Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {lessons.map((lesson) => (
                    <Lesson3DCard 
                        key={lesson.id} 
                        title={lesson.title} 
                        Icon={lesson.icon} 
                        colorTheme={lesson.colorTheme} 
                        borderColor={lesson.borderColor}
                        downloadUrl={lesson.downloadUrl}
                    />
                ))}
            </div>
        </div>
    );
};
