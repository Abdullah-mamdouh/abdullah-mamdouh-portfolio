import type { Experience } from "@/lib/types";

/**
 * Work history from the CV, newest first.
 * Entries with an empty `responsibilities` array are PLACEHOLDERS: the CV lists
 * only the role and dates for them. Add verified bullet points when available.
 */
export const experience: Experience[] = [
  {
    company: "Sahl Solutions",
    role: { en: "Senior Flutter Developer", ar: "مطوّر Flutter أول" },
    start: { en: "Feb 2025", ar: "فبراير 2025" },
    end: null,
    current: true,
    employmentType: "full-time",
    responsibilities: [
      {
        en: "Developed and maintained production Flutter applications for Android and iOS.",
        ar: "تطوير وصيانة تطبيقات Flutter في بيئة الإنتاج لنظامي Android وiOS.",
      },
      {
        en: "Integrated payment gateways, including Apple Pay and online payment systems.",
        ar: "تكامل بوابات الدفع، بما في ذلك Apple Pay وأنظمة الدفع الإلكتروني.",
      },
      {
        en: "Implemented push notifications using Firebase Cloud Messaging.",
        ar: "تنفيذ الإشعارات الفورية باستخدام Firebase Cloud Messaging.",
      },
      {
        en: "Optimized application performance and reduced loading times.",
        ar: "تحسين أداء التطبيقات وتقليل أوقات التحميل.",
      },
      {
        en: "Designed scalable architectures using Clean Architecture and BLoC.",
        ar: "تصميم معماريات قابلة للتوسّع باستخدام Clean Architecture وBLoC.",
      },
      {
        en: "Published and maintained apps on Google Play Store and Apple App Store.",
        ar: "نشر التطبيقات وصيانتها على متجر Google Play ومتجر Apple App Store.",
      },
    ],
    technologies: ["Flutter", "Dart", "BLoC", "Clean Architecture", "Firebase", "FCM", "Apple Pay", "Payment Gateways"],
  },
  {
    company: "Zetaton",
    role: { en: "Flutter Developer", ar: "مطوّر Flutter" },
    start: { en: "Nov 2024", ar: "نوفمبر 2024" },
    end: { en: "Feb 2025", ar: "فبراير 2025" },
    current: false,
    employmentType: "full-time",
    responsibilities: [],
    technologies: ["Flutter", "Dart"],
  },
  {
    company: "MIND for Information Technology and Media",
    role: { en: "Flutter Developer", ar: "مطوّر Flutter" },
    start: { en: "May 2024", ar: "مايو 2024" },
    end: { en: "Jan 2025", ar: "يناير 2025" },
    current: false,
    employmentType: "full-time",
    responsibilities: [],
    technologies: ["Flutter", "Dart"],
  },
  {
    company: "Algoriza",
    role: { en: "Flutter Developer Intern", ar: "مطوّر Flutter متدرّب" },
    start: { en: "May 2022", ar: "مايو 2022" },
    end: { en: "Oct 2022", ar: "أكتوبر 2022" },
    current: false,
    employmentType: "internship",
    responsibilities: [],
    technologies: ["Flutter", "Dart"],
  },
  {
    company: "GRIP",
    role: { en: "Flutter Developer Intern", ar: "مطوّر Flutter متدرّب" },
    start: { en: "Feb 2022", ar: "فبراير 2022" },
    end: { en: "Mar 2022", ar: "مارس 2022" },
    current: false,
    employmentType: "internship",
    responsibilities: [],
    technologies: ["Flutter", "Dart"],
  },
  {
    company: "Freelance",
    role: { en: "Software Engineer", ar: "مهندس برمجيات" },
    start: { en: "Jan 2021", ar: "يناير 2021" },
    end: { en: "Apr 2022", ar: "أبريل 2022" },
    current: false,
    employmentType: "freelance",
    responsibilities: [],
    technologies: [],
  },
];
