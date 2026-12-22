import type { Localized } from "@/lib/types";

export const profile = {
  name: { en: "Abdullah Mamdouh", ar: "عبدالله ممدوح" } satisfies Localized,
  fullName: "Abdullah Mamdouh Atwa",
  initials: "AM",
  title: {
    en: "Senior Flutter Developer | Software Engineer",
    ar: "مطوّر Flutter أول | مهندس برمجيات",
  } satisfies Localized,
  tagline: {
    en: "Build Scalable Mobile Applications with Exceptional User Experiences.",
    ar: "أبني تطبيقات جوّال قابلة للتوسّع بتجارب استخدام استثنائية.",
  } satisfies Localized,
  intro: {
    en: "I'm a Senior Flutter Developer with 4+ years of experience building production-grade cross-platform apps for Android, iOS, and Desktop — with Clean Architecture, payment integrations, real-time features, and a strong focus on performance.",
    ar: "مطوّر Flutter أول بخبرة تزيد عن 4 سنوات في بناء تطبيقات متعددة المنصات جاهزة للإنتاج لأنظمة Android وiOS وسطح المكتب، مع الاعتماد على Clean Architecture وتكامل بوابات الدفع والميزات اللحظية وتركيز كبير على الأداء.",
  } satisfies Localized,
  yearsOfExperience: 4,
  location: { en: "Cairo, Egypt", ar: "القاهرة، مصر" } satisfies Localized,
  email: "abdullah.mamdouh2000@gmail.com",
  socials: {
    github: "https://github.com/Abdullah-mamdouh",
    linkedin: "https://www.linkedin.com/in/abdullah-mamdouh-084191211/",
    codeforces: "https://codeforces.com/profile/Abdullah_Mamdouh",
  },
  domains: [
    { en: "Food Delivery", ar: "توصيل الطعام" },
    { en: "Transportation", ar: "النقل" },
    { en: "E-Commerce", ar: "التجارة الإلكترونية" },
    { en: "HR", ar: "الموارد البشرية" },
    { en: "Education", ar: "التعليم" },
    { en: "FinTech", ar: "التقنية المالية" },
  ] satisfies Localized[],
  languages: [
    { en: "Arabic — Native", ar: "العربية — اللغة الأم" },
    { en: "English — Very Good", ar: "الإنجليزية — جيد جدًا" },
  ] satisfies Localized[],
  education: {
    degree: {
      en: "B.Sc. in Computer Science",
      ar: "بكالوريوس علوم الحاسب",
    } satisfies Localized,
    // PLACEHOLDER: the CV does not name the university — add it here if you want it shown.
    institution: {
      en: "Faculty of Computer Science and Information Systems",
      ar: "كلية الحاسبات ونظم المعلومات",
    } satisfies Localized,
    year: "2022",
    grade: { en: "Very Good · GPA 3.18", ar: "جيد جدًا · المعدل 3.18" } satisfies Localized,
    project: {
      en: "Graduation project: RPekia — graded Excellent",
      ar: "مشروع التخرج: RPekia — بتقدير امتياز",
    } satisfies Localized,
  },
};
