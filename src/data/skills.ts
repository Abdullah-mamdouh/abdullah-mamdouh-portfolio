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
    skills: ["REST APIs", "Dio", "WebSockets", "Firebase", "JSON", "Swagger"],
  },
  {
    id: "payments",
    title: { en: "Payments & Commerce", ar: "الدفع والتجارة الإلكترونية" },
    icon: "credit-card",
    skills: ["Apple Pay", "Tabby", "Tamara", "Tap Payments", "Payment Gateways", "Shopping Cart & Checkout"],
  },
  {
    id: "integrations",
    title: { en: "Integrations", ar: "التكاملات" },
    icon: "plug",
    skills: ["Firebase Messaging", "OneSignal", "Google Maps", "Deep Linking"],
  },
  {
    id: "analytics",
    title: { en: "Analytics & Monitoring", ar: "التحليلات والمراقبة" },
    icon: "chart",
    skills: ["Firebase Analytics", "UXCam", "CleverTap", "Sentry (Error Tracking)"],
  },
  {
    id: "marketing",
    title: { en: "Marketing & Attribution", ar: "التسويق وتتبّع الحملات" },
    icon: "megaphone",
    skills: ["AppsFlyer", "Facebook App Events", "Snapchat Events", "X Events", "TikTok Events"],
  },
  {
    id: "devops",
    title: { en: "DevOps & Delivery", ar: "DevOps والإطلاق" },
    icon: "workflow",
    skills: ["CI/CD", "GitHub Actions", "Fastlane", "Shorebird (Code Push)"],
  },
  {
    id: "tools",
    title: { en: "Tools & Practices", ar: "الأدوات والممارسات" },
    icon: "wrench",
    skills: ["Git", "GitHub", "Xcode", "Android Studio", "VS Code", "Postman", "Code Review", "AI Tools"],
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
