










import { BookOpen, Star, Zap, Layers, Crown, Lightbulb, Moon, Languages, Calculator, HeartHandshake, Palette, FolderOpen, Globe, Scroll, Heart, Scale, HandHelping, FileText, Brush, Users, Sun, Shield, Clock, Image, Scissors, Shapes, Microscope, Type, AudioLines, Baseline, Pilcrow, MessageSquare, CalendarRange, BrainCircuit, ClipboardList, LayoutTemplate, Files, Map, Landmark, Compass, Activity, PenTool, LayoutGrid, HeartPulse, Sprout, Smile, Feather, Mic, Sparkles, Gamepad2, Speaker, Droplets, Fingerprint, Apple, Eye, Wind, RefreshCw, LifeBuoy } from 'lucide-react';
import { LevelData, SubjectData, ResourceData, ModuleData, LessonData, TeacherItem } from './types';

// Helper icon for placeholder lessons
const School = Landmark;
const Wallet = LayoutGrid;

export const LEVELS: LevelData[] = [
  {
    id: 1,
    title: "المستوى الأول",
    description: "المواد الأساسية والمهارات القرائية الأولية.",
    icon: BookOpen,
    colorTheme: {
      primary: "bg-cyan-500",
      secondary: "border-cyan-700",
      text: "text-cyan-900",
      shadow: "shadow-cyan-200"
    }
  },
  {
    id: 2,
    title: "المستوى الثاني",
    description: "أنشطة تفاعلية لتعزيز الحساب واللغة.",
    icon: Star,
    colorTheme: {
      primary: "bg-sky-500",
      secondary: "border-sky-700",
      text: "text-sky-900",
      shadow: "shadow-sky-200"
    }
  },
  {
    id: 3,
    title: "المستوى الثالث",
    description: "دروس رقمية في العلوم والمواد الاجتماعية.",
    icon: Zap,
    colorTheme: {
      primary: "bg-blue-500",
      secondary: "border-blue-700",
      text: "text-blue-900",
      shadow: "shadow-blue-200"
    }
  },
  {
    id: 4,
    title: "المستوى الرابع",
    description: "تطبيقات عملية ومشاريع بحثية متقدمة.",
    icon: Layers,
    colorTheme: {
      primary: "bg-indigo-500",
      secondary: "border-indigo-700",
      text: "text-indigo-900",
      shadow: "shadow-indigo-200"
    }
  },
  {
    id: 5,
    title: "المستوى الخامس",
    description: "حقائب رقمية شاملة للتحضير للاختبارات.",
    icon: Lightbulb,
    colorTheme: {
      primary: "bg-violet-500",
      secondary: "border-violet-700",
      text: "text-violet-900",
      shadow: "shadow-violet-200"
    }
  },
  {
    id: 6,
    title: "المستوى السادس",
    description: "موارد إثرائية للانتقال للمرحلة المتوسطة.",
    icon: Crown,
    colorTheme: {
      primary: "bg-rose-500",
      secondary: "border-rose-700",
      text: "text-rose-900",
      shadow: "shadow-rose-200"
    }
  }
];

export const SUBJECTS: SubjectData[] = [
  {
    id: 1,
    title: "التربية الإسلامية",
    icon: Moon,
    colorTheme: {
      primary: "bg-emerald-500",
      secondary: "#047857", // emerald-700
      text: "text-emerald-900",
      iconBg: "text-emerald-600"
    }
  },
  {
    id: 2,
    title: "اللغة العربية",
    icon: BookOpen,
    colorTheme: {
      primary: "bg-amber-500",
      secondary: "#b45309", // amber-700
      text: "text-amber-900",
      iconBg: "text-amber-600"
    }
  },
  {
    id: 3,
    title: "اللغة الفرنسية",
    icon: Languages,
    colorTheme: {
      primary: "bg-indigo-500",
      secondary: "#4338ca", // indigo-700
      text: "text-indigo-100",
      iconBg: "text-indigo-600"
    }
  },
  {
    id: 4,
    title: "الرياضيات",
    icon: Calculator,
    colorTheme: {
      primary: "bg-rose-500",
      secondary: "#be123c", // rose-700
      text: "text-rose-100",
      iconBg: "text-rose-600"
    }
  },
  {
    id: 9,
    title: "النشاط العلمي",
    icon: Microscope,
    colorTheme: {
      primary: "bg-lime-500",
      secondary: "#4d7c0f", // lime-700
      text: "text-lime-900",
      iconBg: "text-lime-600"
    }
  },
  {
    id: 5,
    title: "المهارات الحياتية",
    icon: HeartHandshake,
    colorTheme: {
      primary: "bg-teal-500",
      secondary: "#0f766e", // teal-700
      text: "text-teal-900",
      iconBg: "text-teal-600"
    }
  },
  {
    id: 6,
    title: "التربية الفنية",
    icon: Palette,
    colorTheme: {
      primary: "bg-fuchsia-500",
      secondary: "#a21caf", // fuchsia-700
      text: "text-fuchsia-100",
      iconBg: "text-fuchsia-600"
    }
  },
  {
    id: 8,
    title: "الاجتماعيات",
    icon: Globe,
    colorTheme: {
      primary: "bg-orange-500",
      secondary: "#c2410c", // orange-700
      text: "text-orange-100",
      iconBg: "text-orange-600"
    }
  },
  {
    id: 7,
    title: "موارد متنوعة",
    icon: FolderOpen,
    colorTheme: {
      primary: "bg-slate-500",
      secondary: "#334155", // slate-700
      text: "text-slate-100",
      iconBg: "text-slate-600"
    }
  }
];

export const RESOURCES: ResourceData[] = [
  // --- Level 1 ---
  { id: 101, levelId: 1, subjectId: 1, title: "الأساس في التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-emerald-600" },
  { id: 102, levelId: 1, subjectId: 1, title: "في رحاب التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-teal-600" },
  { id: 103, levelId: 1, subjectId: 1, title: "المفيد في التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-green-600" },
  { id: 104, levelId: 1, subjectId: 1, title: "الواضح في التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-lime-600" },
  { id: 201, levelId: 1, subjectId: 2, title: "عالم اللغة العربية", type: "كتاب التلميذ", colorClass: "bg-amber-600" },
  { id: 141, levelId: 1, subjectId: 4, title: "احترف الرياضيات", type: "كتاب التلميذ", colorClass: "bg-rose-600" },
  { id: 131, levelId: 1, subjectId: 3, title: "Le Français - Niveau 1", type: "Manuel de l'élève", colorClass: "bg-indigo-600" },
  { id: 901, levelId: 1, subjectId: 9, title: "فضاء النشاط العلمي", type: "كتاب التلميذ", colorClass: "bg-lime-600" },
  { id: 902, levelId: 1, subjectId: 9, title: "الواضح في النشاط العلمي", type: "كتاب التلميذ", colorClass: "bg-emerald-600" },
  { id: 903, levelId: 1, subjectId: 9, title: "الجديد في النشاط العلمي", type: "كتاب التلميذ", colorClass: "bg-teal-600" },
  { id: 904, levelId: 1, subjectId: 9, title: "الأساسي في النشاط العلمي", type: "كتاب التلميذ", colorClass: "bg-green-600" },
  { id: 501, levelId: 1, subjectId: 5, title: "كتاب المهارات الحياتية", type: "مقرر دراسي", colorClass: "bg-teal-600" },
  { id: 161, levelId: 1, subjectId: 6, title: "الأساس في التربية الفنية", type: "كتاب التلميذ", colorClass: "bg-fuchsia-600" },
  
  // --- Level 2 ---
  { id: 211, levelId: 2, subjectId: 1, title: "مرشدي في التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-emerald-600" },
  { id: 212, levelId: 2, subjectId: 1, title: "في رحاب التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-teal-600" },
  { id: 213, levelId: 2, subjectId: 1, title: "الممتاز في التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-lime-600" },
  { id: 202, levelId: 2, subjectId: 2, title: "في رحاب اللغة العربية", type: "كتاب التلميذ", colorClass: "bg-amber-600" },
  { id: 203, levelId: 2, subjectId: 2, title: "كتابي في اللغة العربية", type: "كتاب التلميذ", colorClass: "bg-orange-600" },
  { id: 204, levelId: 2, subjectId: 2, title: "مرشدي في اللغة العربية", type: "كتاب التلميذ", colorClass: "bg-amber-500" },
  { id: 261, levelId: 2, subjectId: 6, title: "المختار في التربية الفنية", type: "كتاب التلميذ", colorClass: "bg-fuchsia-600" },
  { id: 921, levelId: 2, subjectId: 9, title: "المختار في النشاط العلمي", type: "كتاب التلميذ", colorClass: "bg-lime-600" },
  { id: 922, levelId: 2, subjectId: 9, title: "المفيد في النشاط العلمي", type: "كتاب التلميذ", colorClass: "bg-emerald-600" },

  // --- Level 3 ---
  { id: 301, levelId: 3, subjectId: 1, title: "الممتاز في التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-emerald-600" },
  { id: 302, levelId: 3, subjectId: 1, title: "الواضح في التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-lime-600" },
  { id: 361, levelId: 3, subjectId: 6, title: "الأساس في التربية الفنية", type: "كتاب التلميذ", colorClass: "bg-fuchsia-600" },
  { id: 931, levelId: 3, subjectId: 9, title: "المنهل في النشاط العلمي", type: "كتاب التلميذ", colorClass: "bg-lime-600" },
  { id: 932, levelId: 3, subjectId: 9, title: "الواضح في النشاط العلمي", type: "كتاب التلميذ", colorClass: "bg-emerald-600" },
  
  // --- Level 4 ---
  { id: 401, levelId: 4, subjectId: 1, title: "المنير في التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-emerald-600" },
  { id: 402, levelId: 4, subjectId: 1, title: "المفيد في التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-teal-600" },
  { id: 403, levelId: 4, subjectId: 1, title: "واحة التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-lime-600" },
  { id: 461, levelId: 4, subjectId: 6, title: "المنير في التربية الفنية", type: "كتاب التلميذ", colorClass: "bg-fuchsia-600" },
  { id: 841, levelId: 4, subjectId: 8, title: "في رحاب الاجتماعيات", type: "كتاب التلميذ", colorClass: "bg-orange-600" },
  { id: 842, levelId: 4, subjectId: 8, title: "الجديد في الاجتماعيات", type: "كتاب التلميذ", colorClass: "bg-amber-600" },
  { id: 941, levelId: 4, subjectId: 9, title: "فضاء النشاط العلمي", type: "كتاب التلميذ", colorClass: "bg-lime-600" },
  { id: 942, levelId: 4, subjectId: 9, title: "المنير في النشاط العلمي", type: "كتاب التلميذ", colorClass: "bg-emerald-600" },
  
  // --- Level 5 ---
  { id: 511, levelId: 5, subjectId: 1, title: "الممتاز في التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-emerald-600" },
  { id: 512, levelId: 5, subjectId: 1, title: "في رحاب التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-teal-600" },
  { id: 513, levelId: 5, subjectId: 1, title: "منار التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-lime-600" },
  { id: 561, levelId: 5, subjectId: 6, title: "الجديد في التربية الفنية", type: "كتاب التلميذ", colorClass: "bg-fuchsia-600" },
  { id: 851, levelId: 5, subjectId: 8, title: "الجديد في الاجتماعيات", type: "كتاب التلميذ", colorClass: "bg-amber-600" },
  { id: 852, levelId: 5, subjectId: 8, title: "المفيد في الاجتماعيات", type: "كتاب التلميذ", colorClass: "bg-orange-600" },
  { id: 951, levelId: 5, subjectId: 9, title: "المنهل في النشاط العلمي", type: "كتاب التلميذ", colorClass: "bg-lime-600" },
  { id: 952, levelId: 5, subjectId: 9, title: "المنير في النشاط العلمي", type: "كتاب التلميذ", colorClass: "bg-emerald-600" },
  { id: 953, levelId: 5, subjectId: 9, title: "الواضح في النشاط العلمي", type: "كتاب التلميذ", colorClass: "bg-teal-600" },
  
  // --- Level 6 ---
  { id: 601, levelId: 6, subjectId: 1, title: "المنير في التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-emerald-600" },
  { id: 602, levelId: 6, subjectId: 1, title: "في رحاب التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-teal-600" },
  { id: 603, levelId: 6, subjectId: 1, title: "المفيد في التربية الإسلامية", type: "كتاب التلميذ", colorClass: "bg-lime-600" },
  { id: 661, levelId: 6, subjectId: 6, title: "الكامل في التربية الفنية", type: "كتاب التلميذ", colorClass: "bg-fuchsia-600" },
  { id: 861, levelId: 6, subjectId: 8, title: "الجديد في الاجتماعيات", type: "كتاب التلميذ", colorClass: "bg-amber-600" },
  { id: 862, levelId: 6, subjectId: 8, title: "المسار في الاجتماعيات", type: "كتاب التلميذ", colorClass: "bg-orange-600" },
  { id: 961, levelId: 6, subjectId: 9, title: "فضاء النشاط العلمي", type: "كتاب التلميذ", colorClass: "bg-lime-600" },
  { id: 962, levelId: 6, subjectId: 9, title: "المفيد في النشاط العلمي", type: "كتاب التلميذ", colorClass: "bg-emerald-600" },
  { id: 963, levelId: 6, subjectId: 9, title: "التجديد في النشاط العلمي", type: "كتاب التلميذ", colorClass: "bg-teal-600" }
];

// Helper function to generate standard modules for Islamic Education books
const generateIslamicModules = (resourceId: number) => [
    { id: Number(`${resourceId}1`), resourceId, title: "القرآن الكريم", icon: Scroll, colorClass: "bg-emerald-500" },
    { id: Number(`${resourceId}2`), resourceId, title: "التزكية (عقيدة)", icon: Heart, colorClass: "bg-violet-500" },
    { id: Number(`${resourceId}3`), resourceId, title: "الاقتداء", icon: Users, colorClass: "bg-indigo-500" },
    { id: Number(`${resourceId}4`), resourceId, title: "الاستجابة", icon: HandHelping, colorClass: "bg-amber-500" },
    { id: Number(`${resourceId}5`), resourceId, title: "القسط", icon: Scale, colorClass: "bg-blue-500" },
    { id: Number(`${resourceId}6`), resourceId, title: "الحكمة", icon: Lightbulb, colorClass: "bg-cyan-500" },
];

// Helper function to generate standard modules for Science books
const generateScienceModules = (resourceId: number) => [
    { id: Number(`${resourceId}1`), resourceId, title: "الوحدة الأولى", icon: Microscope, colorClass: "bg-lime-500" },
    { id: Number(`${resourceId}2`), resourceId, title: "الوحدة الثانية", icon: Activity, colorClass: "bg-emerald-500" },
    { id: Number(`${resourceId}3`), resourceId, title: "الوحدة الثالثة", icon: HeartPulse, colorClass: "bg-teal-500" },
    { id: Number(`${resourceId}4`), resourceId, title: "الوحدة الرابعة", icon: Droplets, colorClass: "bg-cyan-500" },
    { id: Number(`${resourceId}5`), resourceId, title: "الوحدة الخامسة", icon: Sprout, colorClass: "bg-green-500" },
    { id: Number(`${resourceId}6`), resourceId, title: "الوحدة السادسة", icon: Zap, colorClass: "bg-blue-500" },
];

// Helper function to generate standard modules for Social Studies
const generateSocialModules = (resourceId: number) => [
    { id: Number(`${resourceId}1`), resourceId, title: "التاريخ", icon: Scroll, colorClass: "bg-amber-600" },
    { id: Number(`${resourceId}2`), resourceId, title: "الجغرافيا", icon: Globe, colorClass: "bg-emerald-600" },
    { id: Number(`${resourceId}3`), resourceId, title: "التربية المدنية", icon: Scale, colorClass: "bg-blue-600" },
];

export const BOOK_MODULES: ModuleData[] = [
    // Level 1 Islamic (101-104)
    ...generateIslamicModules(101),
    ...generateIslamicModules(102),
    ...generateIslamicModules(103),
    ...generateIslamicModules(104),

    // Level 1 Other Subjects
    { id: 1411, resourceId: 141, title: "الأعداد والحساب", icon: Calculator, colorClass: "bg-rose-500" },
    { id: 1412, resourceId: 141, title: "الهندسة والفضاء", icon: Shapes, colorClass: "bg-indigo-500" },
    { id: 1413, resourceId: 141, title: "القياس", icon: Scale, colorClass: "bg-amber-500" },
    { id: 1414, resourceId: 141, title: "ألعاب وتطبيقات تفاعلية", icon: Gamepad2, colorClass: "bg-violet-500" },

    { id: 2011, resourceId: 201, title: "الوحدة الأولى: الأسرة", icon: Users, colorClass: "bg-amber-500" },
    { id: 2012, resourceId: 201, title: "الوحدة الثانية: المدرسة", icon: BookOpen, colorClass: "bg-amber-500" },
    { id: 2013, resourceId: 201, title: "الوحدة الثالثة: النظافة", icon: Sparkles, colorClass: "bg-amber-500" },
    
    // Level 1 Science
    ...generateScienceModules(901),
    ...generateScienceModules(902),
    ...generateScienceModules(903),
    ...generateScienceModules(904),

    // Level 1 Life Skills
    { id: 5011, resourceId: 501, title: "الوحدة 1: علاقتي بذاتي وبالآخرين", icon: Smile, colorClass: "bg-teal-500" },
    { id: 5012, resourceId: 501, title: "الوحدة 2: حياتي المدرسية", icon: School, colorClass: "bg-teal-500" },
    { id: 5013, resourceId: 501, title: "الوحدة 3: السلامة والوقاية", icon: Shield, colorClass: "bg-teal-500" },
    { id: 5014, resourceId: 501, title: "الوحدة 4: الصحة والنظافة", icon: HeartPulse, colorClass: "bg-teal-500" },
    { id: 5015, resourceId: 501, title: "الوحدة 5: البيئة والمواطنة", icon: Globe, colorClass: "bg-teal-500" },
    { id: 5016, resourceId: 501, title: "الوحدة 6: المال والتكنولوجيا", icon: Wallet, colorClass: "bg-teal-500" },

    // Level 2 Islamic
    ...generateIslamicModules(211),
    ...generateIslamicModules(212),
    ...generateIslamicModules(213),

    // Level 2 Science
    ...generateScienceModules(921),
    ...generateScienceModules(922),

    // Level 3 Islamic
    ...generateIslamicModules(301),
    ...generateIslamicModules(302),
    // Level 3 Science
    ...generateScienceModules(931),
    ...generateScienceModules(932),

    // Level 4 Islamic
    ...generateIslamicModules(401),
    ...generateIslamicModules(402),
    ...generateIslamicModules(403),
    // Level 4 Social Studies
    ...generateSocialModules(841),
    ...generateSocialModules(842),
    // Level 4 Science
    ...generateScienceModules(941),
    ...generateScienceModules(942),

    // Level 5 Islamic
    ...generateIslamicModules(511),
    ...generateIslamicModules(512),
    ...generateIslamicModules(513),
    // Level 5 Social Studies
    ...generateSocialModules(851),
    ...generateSocialModules(852),
    // Level 5 Science
    ...generateScienceModules(951),
    ...generateScienceModules(952),
    ...generateScienceModules(953),

    // Level 6 Islamic
    ...generateIslamicModules(601),
    ...generateIslamicModules(602),
    ...generateIslamicModules(603),
    // Level 6 Social Studies
    ...generateSocialModules(861),
    ...generateSocialModules(862),
    // Level 6 Science
    ...generateScienceModules(961),
    ...generateScienceModules(962),
    ...generateScienceModules(963),

    // Art Units (Generated for all art books present in RESOURCES)
    // Level 1 (161), Level 2 (261), Level 3 (361), Level 4 (461), Level 5 (561), Level 6 (661)
    ...[161, 261, 361, 461, 561, 661].flatMap(id => [
        { id: Number(`${id}1`), resourceId: id, title: "الوحدة الأولى", icon: Palette, colorClass: "bg-fuchsia-500" },
        { id: Number(`${id}2`), resourceId: id, title: "الوحدة الثانية", icon: Brush, colorClass: "bg-pink-500" },
        { id: Number(`${id}3`), resourceId: id, title: "الوحدة الثالثة", icon: Shapes, colorClass: "bg-purple-500" },
        { id: Number(`${id}4`), resourceId: id, title: "الوحدة الرابعة", icon: Image, colorClass: "bg-violet-500" },
        { id: Number(`${id}5`), resourceId: id, title: "الوحدة الخامسة", icon: Scissors, colorClass: "bg-rose-500" },
        { id: Number(`${id}6`), resourceId: id, title: "الوحدة السادسة", icon: PenTool, colorClass: "bg-indigo-500" },
    ]),
];

export const TEACHER_SPACE_ITEMS: TeacherItem[] = [
    { id: 1, title: "خطاطات وتوازيع", icon: LayoutTemplate, colorClass: "bg-indigo-500", sideColor: "#4338ca" },
    { id: 2, title: "فروض ومراقبة مستمرة", icon: ClipboardList, colorClass: "bg-rose-500", sideColor: "#be123c" },
    { id: 3, title: "الدعم المؤسساتي", icon: LifeBuoy, colorClass: "bg-emerald-500", sideColor: "#047857" },
    { id: 4, title: "وثائق تربوية", icon: Files, colorClass: "bg-amber-500", sideColor: "#b45309" },
    { id: 5, title: "استعمالات الزمن", icon: CalendarRange, colorClass: "bg-cyan-500", sideColor: "#0e7490" },
    { id: 6, title: "الحياة المدرسية", icon: Smile, colorClass: "bg-violet-500", sideColor: "#7c3aed" }
];

export const MODULE_CONTENTS: LessonData[] = [
  // ... (keeping existing content same)
  // --- Math Level 1 (Resource 141) ---
  { id: 14111, moduleId: 1411, title: "تعرف الأعداد من 0 إلى 9", imageUrl: "https://img.freepik.com/free-vector/cartoon-numbers-collection_23-2148889960.jpg", downloadUrl: "#", colorClass: "bg-rose-500" },
  { id: 14112, moduleId: 1411, title: "مقارنة وترتيب الأعداد 0-9", imageUrl: "https://img.freepik.com/free-vector/kids-math-education-banner_1308-46596.jpg", downloadUrl: "#", colorClass: "bg-rose-500" },
  { id: 14113, moduleId: 1411, title: "الجمع: الأعداد من 0 إلى 9", imageUrl: "https://img.freepik.com/free-vector/math-worksheet-template_1308-99834.jpg", downloadUrl: "#", colorClass: "bg-rose-500" },
  { id: 14114, moduleId: 1411, title: "الأعداد من 10 إلى 20", imageUrl: "https://img.freepik.com/free-vector/counting-numbers-concept-illustration_114360-8825.jpg", downloadUrl: "#", colorClass: "bg-rose-500" },
  
  { id: 14121, moduleId: 1412, title: "المربع والمستطيل والمثلث", imageUrl: "https://img.freepik.com/free-vector/geometric-shapes-education_23-2148819667.jpg", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 14122, moduleId: 1412, title: "التموضع في الفضاء: يمين/يسار", imageUrl: "https://img.freepik.com/free-vector/opposite-adjectives-worksheet_1308-99802.jpg", downloadUrl: "#", colorClass: "bg-indigo-500" },

  // --- Arabic Level 1 (Resource 201) ---
  { id: 20111, moduleId: 2011, title: "حرف الدال: قراءة وكتابة", imageUrl: "https://img.freepik.com/free-vector/arabic-alphabet-education_23-2148886659.jpg", downloadUrl: "#" },
  { id: 20112, moduleId: 2011, title: "حرف الميم: قراءة وكتابة", imageUrl: "https://img.freepik.com/free-vector/arabic-alphabet-education_23-2148886659.jpg", downloadUrl: "#" },
  { id: 20113, moduleId: 2011, title: "حكاية: أسرة سعيدة", imageUrl: "https://img.freepik.com/free-vector/happy-family-illustration_1308-2655.jpg", downloadUrl: "#" },
  { id: 20121, moduleId: 2012, title: "حرف الباء: قراءة وكتابة", imageUrl: "https://img.freepik.com/free-vector/arabic-alphabet-education_23-2148886659.jpg", downloadUrl: "#" },

  // --- Islamic Ed Level 1 (Al-Asas 101) ---
  // Quran Module (1011)
  { id: 101101, moduleId: 1011, title: "سورة الفاتحة", imageUrl: "", downloadUrl: "https://docs.google.com/presentation/d/1RvfZnkUDKzjbGwXUAXZpRnkRZo7ZC8i3/edit", colorClass: "bg-emerald-500" },
  { id: 101102, moduleId: 1011, title: "سورة التين", imageUrl: "", downloadUrl: "https://docs.google.com/presentation/d/16ip_Svn4fvyxUNjsLsZiTNhsFsFUN0ar/edit?usp=drive_link&ouid=113679199324333167836&rtpof=true&sd=true", colorClass: "bg-emerald-500" },
  { id: 101103, moduleId: 1011, title: "سورة قريش", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 101104, moduleId: 1011, title: "سورة الإخلاص", imageUrl: "", downloadUrl: "https://docs.google.com/presentation/d/1nkEGfWlfLjiuCMPcPFDPWeCFaYISI8iS/edit?rtpof=true&sd=true", colorClass: "bg-emerald-500" },
  { id: 101105, moduleId: 1011, title: "سورة الفيل", imageUrl: "", downloadUrl: "https://docs.google.com/presentation/d/1bRfPwp6uAv9T6y12cVERekdZj3UNjT5t/edit", colorClass: "bg-emerald-500" },
  { id: 101106, moduleId: 1011, title: "سورة الكافرون", imageUrl: "", downloadUrl: "https://docs.google.com/presentation/d/1a0QQ8nQVy9Yo3SEqPsIiL-DacJ1ckn4C/edit?rtpof=true&sd=true", colorClass: "bg-emerald-500" },
  { id: 101107, moduleId: 1011, title: "سورة الفلق", imageUrl: "", downloadUrl: "https://docs.google.com/presentation/d/1FSeTOvbPqFrORlqS7BhDluXOfd7hkuVT/edit?rtpof=true&sd=true", colorClass: "bg-emerald-500" },
  { id: 101108, moduleId: 1011, title: "سورة الناس", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 101109, moduleId: 1011, title: "سورة القدر", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 101110, moduleId: 1011, title: "سورة الضحى", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 101111, moduleId: 1011, title: "دعم وتثبيت", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },

  // Aqidah Module (1012) - Al-Asas Level 1
  { id: 10121, moduleId: 1012, title: "الله ربي", imageUrl: "", downloadUrl: "https://docs.google.com/presentation/d/1Cj-dJmfZoKFDdqMFXRTGZ0IyEPd84zM-/edit?usp=sharing&ouid=113679199324333167836&rtpof=true&sd=true", colorClass: "bg-violet-500" },
  { id: 10122, moduleId: 1012, title: "الله خلقني وسواني", imageUrl: "", downloadUrl: "https://docs.google.com/presentation/d/1fPpw45kMXQVXWxGrDR3XvrSdEOwqy5dz/edit?usp=sharing&ouid=113679199324333167836&rtpof=true&sd=true", colorClass: "bg-violet-500" },
  { id: 10123, moduleId: 1012, title: "الله الواحد الصمد", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 10124, moduleId: 1012, title: "الله يحفظني ويرعاني", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 10125, moduleId: 1012, title: "الله ينجيني", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 10126, moduleId: 1012, title: "معنى لا إله إلا الله محمد رسول الله", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 10127, moduleId: 1012, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },

  // Iqtida Module (1013) - Al-Asas Level 1
  { id: 10131, moduleId: 1013, title: "محمد نبيي", imageUrl: "", downloadUrl: "https://drive.google.com/file/d/1HAmQlRYKYeoJ146XzAIFRhsTCDbcz9mA/view?usp=drive_link", colorClass: "bg-indigo-500" },
  { id: 10132, moduleId: 1013, title: "مولد الرسول صلى الله عليه وسلم", imageUrl: "", downloadUrl: "https://docs.google.com/presentation/d/1tSjglq3VklB6nrgcScAvRSe3xOTn2ZFA/edit?usp=drive_link&ouid=113679199324333167836&rtpof=true&sd=true", colorClass: "bg-indigo-500" },
  { id: 10133, moduleId: 1013, title: "مولد الرسول (ص) : قصة الفيل", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 10134, moduleId: 1013, title: "رضاعة الرسول صلى الله عليه وسلم", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 10135, moduleId: 1013, title: "يتم الرسول صلى الله عليه وسلم وكفالته", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 10136, moduleId: 1013, title: "أحب رسول الله (ص) أوقره", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 10137, moduleId: 1013, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },

  // Istijaba Module (1014) - Al-Asas Level 1
  { id: 10141, moduleId: 1014, title: "أعبد الله على هدى رسول الله (ص)", imageUrl: "", downloadUrl: "https://docs.google.com/presentation/d/1_iZh8DLG4HX7l6p0-wNfax7AyodgW4oZ/edit?rtpof=true&sd=true", colorClass: "bg-amber-500" },
  { id: 10142, moduleId: 1014, title: "أستعد للوضوء", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },
  { id: 10143, moduleId: 1014, title: "أتوضأ عمليا", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },
  { id: 10144, moduleId: 1014, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },

  // Qist Module (1015) - Al-Asas Level 1
  { id: 10151, moduleId: 1015, title: "أوحد الله", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },
  { id: 10152, moduleId: 1015, title: "أحب الله ورسوله", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },
  { id: 10153, moduleId: 1015, title: "أطهر جسمي وثيابي", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },
  { id: 10154, moduleId: 1015, title: "أحسن معاملة زملائي", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },
  { id: 10155, moduleId: 1015, title: "أشكر الناس", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },
  { id: 10156, moduleId: 1015, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },

  // Hikmah Module (1016) - Al-Asas Level 1
  { id: 10161, moduleId: 1016, title: "انفع ولا اضر", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 10162, moduleId: 1016, title: "أعتني بطهارة مكاني", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 10163, moduleId: 1016, title: "أقتصد في استعمال الماء", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 10164, moduleId: 1016, title: "أتعاون مع زملائي", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 10165, moduleId: 1016, title: "أتحدث بنعم الله", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 10166, moduleId: 1016, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },

  // --- Islamic Ed Level 1 (Fi Rihab 102) ---
  // Quran Module (1021)
  { id: 102101, moduleId: 1021, title: "سورة الفاتحة", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 102102, moduleId: 1021, title: "سورة التين", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 102103, moduleId: 1021, title: "سورة قريش", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 102104, moduleId: 1021, title: "سورة الإخلاص", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 102105, moduleId: 1021, title: "سورة الفيل", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 102106, moduleId: 1021, title: "سورة الكافرون", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 102107, moduleId: 1021, title: "سورة الفلق", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 102108, moduleId: 1021, title: "سورة الناس", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 102109, moduleId: 1021, title: "سورة القدر", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 102110, moduleId: 1021, title: "سورة الضحى", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 102111, moduleId: 1021, title: "دعم وتثبيت", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },

  // Aqidah Module (1022)
  { id: 10221, moduleId: 1022, title: "الله ربي", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 10222, moduleId: 1022, title: "الله خلقني وسواني", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 10223, moduleId: 1022, title: "الله الواحد الصمد", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 10224, moduleId: 1022, title: "الله يحفظني ويرعاني", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 10225, moduleId: 1022, title: "الله ينجيني", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 10226, moduleId: 1022, title: "معنى لا إله إلا الله محمد رسول الله", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 10227, moduleId: 1022, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },

  // Iqtida Module (1023)
  { id: 10231, moduleId: 1023, title: "محمد نبيي", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 10232, moduleId: 1023, title: "مولد الرسول صلى الله عليه وسلم", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 10233, moduleId: 1023, title: "مولد الرسول (ص) : قصة الفيل", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 10234, moduleId: 1023, title: "رضاعة الرسول صلى الله عليه وسلم", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 10235, moduleId: 1023, title: "يتم الرسول صلى الله عليه وسلم وكفالته", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 10236, moduleId: 1023, title: "أحب رسول الله (ص) وأصلي عليه", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 10237, moduleId: 1023, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },

  // Istijaba Module (1024)
  { id: 10241, moduleId: 1024, title: "أعبد الله على هدى رسول الله (ص)", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },
  { id: 10242, moduleId: 1024, title: "أستعد للوضوء", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },
  { id: 10243, moduleId: 1024, title: "أتوضأ عمليا", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },
  { id: 10244, moduleId: 1024, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },

  // Qist Module (1025)
  { id: 10251, moduleId: 1025, title: "أوحد الله", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },
  { id: 10252, moduleId: 1025, title: "أحب الله ورسوله", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },
  { id: 10253, moduleId: 1025, title: "أطهر جسمي وثيابي", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },
  { id: 10254, moduleId: 1025, title: "أحسن معاملة زملائي", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },
  { id: 10255, moduleId: 1025, title: "أشكر الناس", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },
  { id: 10256, moduleId: 1025, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },

  // Hikmah Module (1026)
  { id: 10261, moduleId: 1026, title: "انفع ولا اضر", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 10262, moduleId: 1026, title: "أعتني بطهارة مكاني", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 10263, moduleId: 1026, title: "أقتصد في استعمال الماء", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 10264, moduleId: 1026, title: "أتعاون مع زملائي", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 10265, moduleId: 1026, title: "أتحدث بنعم الله", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 10266, moduleId: 1026, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },

  // --- Islamic Ed Level 2 (Murshidi 211) ---
  // Quran (2111)
  { id: 21111, moduleId: 2111, title: "سورة الفاتحة", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 21112, moduleId: 2111, title: "سورة الفيل", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 21113, moduleId: 2111, title: "سورة قريش", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 21114, moduleId: 2111, title: "سورة الشرح", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 21115, moduleId: 2111, title: "سورة الهمزة", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 21116, moduleId: 2111, title: "سورة الماعون", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 21117, moduleId: 2111, title: "سورة البلد", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 21118, moduleId: 2111, title: "سورة التكاثر", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 21119, moduleId: 2111, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },

  // Aqidah (Tazkiyah) (2112)
  { id: 21121, moduleId: 2112, title: "الله رب العالمين الواحد الخالق الحافظ", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 21122, moduleId: 2112, title: "الله يهديني : الهادي", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 21123, moduleId: 2112, title: "الله يطعمني ويسقيني : الغني الرزاق", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 21124, moduleId: 2112, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },

  // Iqtida (2113)
  { id: 21131, moduleId: 2113, title: "مولد الرسول صلى الله عليه وسلم ونشأته", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 21132, moduleId: 2113, title: "الرسول صلى الله عليه وسلم : المطهر", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 21133, moduleId: 2113, title: "علامات النبوة : قصة الراهب بحيرى", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 21134, moduleId: 2113, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },

  // Istijaba (2114)
  { id: 21141, moduleId: 2114, title: "أتوضأ عمليا", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },
  { id: 21142, moduleId: 2114, title: "أتعرف الصلوات المفروضة", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },
  { id: 21143, moduleId: 2114, title: "أصلي الصبح", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },
  { id: 21144, moduleId: 2114, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },

  // Qist (2115)
  { id: 21151, moduleId: 2115, title: "لا أشرك بربي أحدا قولا وعملا", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },
  { id: 21152, moduleId: 2115, title: "أطهر قلبي من الكراهية والسخرية", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },
  { id: 21153, moduleId: 2115, title: "لا أسرف في أكلي وشربي", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },
  { id: 21154, moduleId: 2115, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },

  // Hikmah (2116)
  { id: 21161, moduleId: 2116, title: "الطهور شطر الإيمان", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 21162, moduleId: 2116, title: "أسهم في نظافة بيتي", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 21163, moduleId: 2116, title: "أسهم في نظافة محيطي", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 21164, moduleId: 2116, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },

  // --- Islamic Ed Level 2 (Fi Rihab 212) ---
  // Quran (2121)
  { id: 212101, moduleId: 2121, title: "سورة الفاتحة", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 212102, moduleId: 2121, title: "سورة الفيل", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 212103, moduleId: 2121, title: "سورة قريش", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 212104, moduleId: 2121, title: "سورة الشرح", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 212105, moduleId: 2121, title: "سورة الهمزة", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 212106, moduleId: 2121, title: "سورة الماعون", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 212107, moduleId: 2121, title: "سورة البلد", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 212108, moduleId: 2121, title: "سورة التكاثر", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 212109, moduleId: 2121, title: "سورة الغاشية", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 212110, moduleId: 2121, title: "سورة النصر", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },
  { id: 212111, moduleId: 2121, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-emerald-500" },

  // Aqidah (2122)
  { id: 21221, moduleId: 2122, title: "الله رب العالمين", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 21222, moduleId: 2122, title: "الله يهديني : الهادي", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 21223, moduleId: 2122, title: "الله الغني الرزاق", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 21224, moduleId: 2122, title: "الله العظيم الجليل", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 21225, moduleId: 2122, title: "الله السميع البصير", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 21226, moduleId: 2122, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },

  // Iqtida (2123)
  { id: 21231, moduleId: 2123, title: "مولد الرسول صلى الله عليه وسلم ونشأته", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 21232, moduleId: 2123, title: "الرسول صلى الله عليه وسلم : المطهر", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 21233, moduleId: 2123, title: "علامات النبوة", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 21234, moduleId: 2123, title: "الرسول المبشر به", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 21235, moduleId: 2123, title: "كدح الرسول : الرعي", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 21236, moduleId: 2123, title: "أقتدي بالرسول", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },
  { id: 21237, moduleId: 2123, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-indigo-500" },

  // Istijaba (2124) - Level 2 Fi Rihab
  { id: 21241, moduleId: 2124, title: "أتوضأ عمليا", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },
  { id: 21242, moduleId: 2124, title: "أتعرف الصلوات المفروضة", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },
  { id: 21243, moduleId: 2124, title: "أصلي الصبح", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },
  { id: 21244, moduleId: 2124, title: "أصلي الظهر والعصر", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },
  { id: 21245, moduleId: 2124, title: "أصلي المغرب والعشاء", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },
  { id: 21246, moduleId: 2124, title: "أذكر الله في صلاتي", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },
  { id: 21247, moduleId: 2124, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-amber-500" },

  // Qist (2125) - Level 2 Fi Rihab
  { id: 21251, moduleId: 2125, title: "أوحد الله وأطيعه", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },
  { id: 21252, moduleId: 2125, title: "أقدر عملي وأجتهد", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },
  { id: 21253, moduleId: 2125, title: "أصلح ولا أفسد", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },
  { id: 21254, moduleId: 2125, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-blue-500" },

  // Hikmah (2126) - Level 2 Fi Rihab
  { id: 21261, moduleId: 2126, title: "الطهور شطر الإيمان", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 21262, moduleId: 2126, title: "أسهم في نظافة بيتي", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 21263, moduleId: 2126, title: "ألتزم آداب الأكل والشرب", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 21264, moduleId: 2126, title: "أسهم في نظافة محيطي", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 21265, moduleId: 2126, title: "أتقن عملي", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 21266, moduleId: 2126, title: "أصلح ولا أفسد", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },
  { id: 21267, moduleId: 2126, title: "دعم عام", imageUrl: "", downloadUrl: "#", colorClass: "bg-cyan-500" },


  // --- Islamic Ed Level 2 (Al-Mumtaz 213) ---
  { id: 21311, moduleId: 2131, title: "سورة العلق: فضل العلم والقراءة", imageUrl: "", downloadUrl: "#" },
  { id: 21312, moduleId: 2131, title: "سورة القدر: فضل ليلة القدر", imageUrl: "", downloadUrl: "#" },
  { id: 21321, moduleId: 2132, title: "الله الخالق الرازق", imageUrl: "", downloadUrl: "#" },
  { id: 21331, moduleId: 2133, title: "الرسول في شبابه: الصادق الأمين", imageUrl: "", downloadUrl: "#" },

  // --- Islamic Ed Level 3 (Al-Mumtaz 301) ---
  // Module 1: Quran
  { id: 301101, moduleId: 3011, title: "سورة الشرح", imageUrl: "", downloadUrl: "#" },
  { id: 301102, moduleId: 3011, title: "سورة العصر", imageUrl: "", downloadUrl: "#" },
  { id: 301103, moduleId: 3011, title: "سورة النصر", imageUrl: "", downloadUrl: "#" },
  { id: 301104, moduleId: 3011, title: "سورة الانفطار", imageUrl: "", downloadUrl: "#" },
  { id: 301105, moduleId: 3011, title: "سورة الشمس", imageUrl: "", downloadUrl: "#" },
  { id: 301106, moduleId: 3011, title: "سورة الأعلى", imageUrl: "", downloadUrl: "#" },
  { id: 301107, moduleId: 3011, title: "سورة العاديات", imageUrl: "", downloadUrl: "#" },
  { id: 301108, moduleId: 3011, title: "سورة الزلزلة", imageUrl: "", downloadUrl: "#" },
  
  // Module 2: Aqidah (Tazkiyah) - Updated
  { id: 30121, moduleId: 3012, title: "الله العظيم", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 30122, moduleId: 3012, title: "الغني الرزاق", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
  { id: 30123, moduleId: 3012, title: "الله خلقني وأحسن صورتي", imageUrl: "", downloadUrl: "#", colorClass: "bg-violet-500" },
];