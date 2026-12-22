import type { SkillGroup } from "@/lib/types";

export const skillGroups: SkillGroup[] = [
  {
    id: "mobile",
    title: { en: "Mobile Development", ar: "تطوير تطبيقات الجوّال" },
    icon: "smartphone",
    skills: ["Flutter", "Dart", "Android", "iOS", "Desktop", "Responsive UI"],
  },
  {
    id: "state",
    title: { en: "State Management", ar: "إدارة الحالة" },
    icon: "layers",
    skills: ["Provider", "ChangeNotifier", "BLoC / Cubit", "Riverpod"],
  },
  {
    id: "architecture",
    title: { en: "Architecture", ar: "المعمارية" },
    icon: "boxes",
    skills: ["Clean Architecture", "SOLID", "Dependency Injection", "Repository Pattern", "MVC", "MVVM"],
  },
  {
    id: "backend",
    title: { en: "Backend Integration", ar: "التكامل مع الخوادم" },
    icon: "server",
    skills: ["REST APIs", "Dio", "WebSockets", "Firebase", "JSON"],
  },
  {
    id: "integrations",
    title: { en: "Integrations", ar: "التكاملات" },
    icon: "plug",
    skills: [
      "Firebase Messaging",
      "OneSignal",
      "Apple Pay",
      "Payment Gateways",
      "Google Maps",
      "AppsFlyer",
      "CleverTap",
    ],
  },
  {
    id: "tools",
    title: { en: "Tools", ar: "الأدوات" },
    icon: "wrench",
    skills: ["Git", "GitHub", "Xcode", "Android Studio", "VS Code", "Postman", "CI/CD"],
  },
  {
    id: "cs",
    title: { en: "CS Fundamentals", ar: "أساسيات علوم الحاسب" },
    icon: "code",
    skills: ["OOP", "Data Structures", "Algorithms", "Java", "C++", "Python"],
  },
  {
    id: "web",
    title: { en: "Web Development", ar: "تطوير الويب" },
    note: { en: "Growing · Full-stack", ar: "قيد التطوّر · Full-stack" },
    icon: "globe",
    skills: ["JavaScript", "TypeScript", "Node.js", "React", "Next.js", "PostgreSQL"],
  },
];
