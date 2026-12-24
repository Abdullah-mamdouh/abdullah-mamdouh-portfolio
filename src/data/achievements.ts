import type { Achievement } from "@/lib/types";

/**
 * Qualitative highlights backed by the CV. No numeric metrics are shown on purpose —
 * add verified numbers (downloads, ratings, performance gains) here if you have them.
 */
export const achievements: Achievement[] = [
  {
    id: "published",
    icon: "rocket",
    title: { en: "Published Store Apps", ar: "تطبيقات منشورة على المتاجر" },
    description: {
      en: "Published and maintained multiple production apps on Google Play and the Apple App Store.",
      ar: "نشر وصيانة عدة تطبيقات إنتاجية على Google Play وApple App Store.",
    },
  },
  {
    id: "payments",
    icon: "credit-card",
    title: { en: "Payment Integrations", ar: "تكامل بوابات الدفع" },
    description: {
      en: "Integrated payment gateways including Apple Pay, Tabby, and Tamara, with cart and checkout flows, into live apps.",
      ar: "دمج بوابات الدفع بما فيها Apple Pay وTabby وTamara، مع سلة التسوق وعملية الدفع، في تطبيقات فعلية.",
    },
  },
  {
    id: "performance",
    icon: "gauge",
    title: { en: "Performance Optimization", ar: "تحسين الأداء" },
    description: {
      en: "Optimized application performance and reduced loading times for a smoother user experience.",
      ar: "تحسين أداء التطبيقات وتقليل أوقات التحميل لتجربة استخدام أكثر سلاسة.",
    },
  },
  {
    id: "realtime",
    icon: "radio",
    title: { en: "Real-time Communication", ar: "الاتصال اللحظي" },
    description: {
      en: "Built real-time features with WebSockets, live tracking, and push notifications.",
      ar: "بناء ميزات لحظية باستخدام WebSockets والتتبّع المباشر والإشعارات الفورية.",
    },
  },
  {
    id: "cross-platform",
    icon: "monitor-smartphone",
    title: { en: "Cross-platform Delivery", ar: "تطوير متعدد المنصات" },
    description: {
      en: "Shipped apps for Android, iOS, and Desktop from a single Flutter codebase.",
      ar: "إطلاق تطبيقات لأنظمة Android وiOS وسطح المكتب من قاعدة كود Flutter واحدة.",
    },
  },
  {
    id: "problem-solving",
    icon: "puzzle",
    title: { en: "Problem Solving", ar: "حل المشكلات" },
    description: {
      en: "Competitive programmer on Codeforces with a strong foundation in data structures and algorithms.",
      ar: "مبرمج تنافسي على Codeforces بأساس قوي في هياكل البيانات والخوارزميات.",
    },
  },
];
