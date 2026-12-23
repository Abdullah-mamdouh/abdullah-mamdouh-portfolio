import type { Localized, Project, ProjectCategory, Screenshot } from "@/lib/types";

/**
 * Screenshots saved as /public/projects/<slug>/<prefix>screen-<n>.webp, all of one size.
 * They come from the apps' public store listings.
 */
function storeScreenshots(slug: string, count: number, width: number, height: number, prefix = ""): Screenshot[] {
  return Array.from({ length: count }, (_, index) => ({
    src: `/projects/${slug}/${prefix}screen-${index + 1}.webp`,
    width,
    height,
  }));
}

/**
 * Projects reflect Abdullah's development work on these apps — the apps and brands
 * belong to their respective owners.
 *
 * To add a project: append an object below. A detail page at /[locale]/projects/<slug>
 * is generated automatically. Empty `responsibilities` arrays and `null` store links
 * are PLACEHOLDERS and are hidden in the UI until filled in.
 */
export const projects: Project[] = [
  {
    slug: "saldwich",
    name: "Saldwich",
    categories: ["food-delivery", "e-commerce"],
    featured: true,
    icon: "utensils",
    accent: ["#f97316", "#ef4444"],
    summary: {
      en: "Food ordering & delivery platform with advanced checkout and subscription functionality.",
      ar: "منصة لطلب الطعام وتوصيله مع عملية دفع متقدمة ونظام اشتراكات.",
    },
    description: {
      en: "Saldwich is a food delivery app for one of the largest restaurant chains in Saudi Arabia, with 25 branches, designed to make meal ordering easier and more convenient for customers. It combines a smooth ordering flow with an advanced checkout, meal subscriptions, loyalty programs, and real-time order updates.",
      ar: "Saldwich تطبيق لتوصيل الطعام لإحدى أكبر سلاسل المطاعم في المملكة العربية السعودية بـ 25 فرعًا، صُمّم لجعل طلب الوجبات أسهل وأكثر راحة للعملاء. يجمع بين تجربة طلب سلسة وعملية دفع متقدمة واشتراكات الوجبات وبرامج الولاء وتحديثات لحظية للطلبات.",
    },
    features: [
      { en: "Food ordering", ar: "طلب الطعام" },
      { en: "Shopping cart", ar: "سلة التسوق" },
      { en: "Advanced checkout", ar: "عملية دفع متقدمة" },
      { en: "Payment integrations", ar: "تكامل بوابات الدفع" },
      { en: "Apple Pay", ar: "Apple Pay" },
      { en: "Meal subscriptions", ar: "اشتراكات الوجبات" },
      { en: "Loyalty programs", ar: "برامج الولاء" },
      { en: "Promotional offers", ar: "العروض الترويجية" },
      { en: "Real-time updates", ar: "تحديثات لحظية" },
      { en: "Push notifications", ar: "الإشعارات الفورية" },
    ],
    responsibilities: [
      {
        en: "Developed the Saldwich food delivery app for Android and iOS.",
        ar: "تطوير تطبيق Saldwich لتوصيل الطعام لنظامي Android وiOS.",
      },
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Provider",
      "Clean Architecture",
      "Firebase",
      "REST APIs",
      "WebSockets",
      "Payment Integrations",
    ],
    platforms: ["Android", "iOS"],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.ruut.ruutapp.saldwich",
      appStore: "https://apps.apple.com/us/app/saldwich/id1538574421",
    },
    appIcon: "/projects/saldwich/icon.webp",
    screenshots: [{ screenshots: storeScreenshots("saldwich", 5, 499, 1080) }],
  },
  {
    slug: "to-nine",
    name: "To-Nine",
    categories: ["e-commerce"],
    featured: true,
    icon: "store",
    accent: ["#8b5cf6", "#ec4899"],
    summary: {
      en: "Marketplace for products and services with vendor management and an in-app wallet.",
      ar: "سوق إلكتروني للمنتجات والخدمات مع إدارة البائعين ومحفظة داخل التطبيق.",
    },
    description: {
      en: "To-Nine (Tonine) is a marketplace app that brings products and services together in one place, with vendor management, an in-app wallet and transaction history, customer complaint handling, integrated payments, and push notifications.",
      ar: "To-Nine (تو ناين) تطبيق سوق إلكتروني يجمع المنتجات والخدمات في مكان واحد، مع إدارة البائعين ومحفظة داخل التطبيق وسجل المعاملات ومعالجة شكاوى العملاء وتكامل الدفع والإشعارات الفورية.",
    },
    features: [
      { en: "Products and services", ar: "المنتجات والخدمات" },
      { en: "Vendor management", ar: "إدارة البائعين" },
      { en: "Wallet", ar: "المحفظة" },
      { en: "Transactions", ar: "المعاملات" },
      { en: "Customer complaints", ar: "شكاوى العملاء" },
      { en: "Payment integrations", ar: "تكامل بوابات الدفع" },
      { en: "Push notifications", ar: "الإشعارات الفورية" },
    ],
    // PLACEHOLDER: add verified responsibilities.
    responsibilities: [],
    technologies: ["Flutter", "Dart", "REST APIs", "Firebase", "Payment Integrations"],
    platforms: ["Android", "iOS"],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.app_tonine_client.sahl",
      appStore: "https://apps.apple.com/us/app/tonine-party/id6757800910",
    },
    appLinks: [
      {
        label: { en: "Customer App", ar: "تطبيق العملاء" },
        googlePlay: "https://play.google.com/store/apps/details?id=com.app_tonine_client.sahl",
        appStore: "https://apps.apple.com/us/app/tonine-party/id6757800910",
      },
      {
        label: { en: "Merchant App", ar: "تطبيق التاجر" },
        googlePlay: "https://play.google.com/store/apps/details?id=com.toNineStore.sahl",
        appStore: "https://apps.apple.com/us/app/tonine-party-for-vendor/id6757811445",
      },
    ],
    appIcon: "/projects/to-nine/icon.webp",
    screenshots: [
      {
        label: { en: "Customer App", ar: "تطبيق العملاء" },
        screenshots: storeScreenshots("to-nine", 4, 540, 1080),
      },
      {
        label: { en: "Merchant App", ar: "تطبيق التاجر" },
        icon: "/projects/to-nine/merchant-icon.webp",
        screenshots: storeScreenshots("to-nine", 4, 540, 1080, "merchant-"),
      },
    ],
  },
  {
    slug: "el-fayrouz",
    name: "El Fayrouz Transportation",
    categories: ["transportation", "education"],
    featured: true,
    icon: "bus",
    accent: ["#06b6d4", "#3b82f6"],
    summary: {
      en: "Student transportation platform with a client app and a driver app, live GPS tracking, and trip management.",
      ar: "منصة لنقل الطلاب تضم تطبيقًا للعملاء وتطبيقًا للسائقين مع تتبّع GPS مباشر وإدارة الرحلات.",
    },
    description: {
      en: "El Fayrouz streamlines student transportation. Students register, select routes, manage subscriptions, and submit payment receipts digitally, with subscription tracking and approval notifications for a smooth onboarding experience. A dedicated driver app handles trips, GPS tracking, and route monitoring, while families follow the driver's live location on Google Maps.",
      ar: "يسهّل تطبيق الفيروز نقل الطلاب؛ حيث يسجّل الطلاب ويختارون المسارات ويديرون اشتراكاتهم ويرفعون إيصالات الدفع رقميًا، مع تتبّع الاشتراك وإشعارات الموافقة لتجربة انضمام سلسة. ويتولى تطبيق السائق إدارة الرحلات وتتبّع GPS ومراقبة المسارات، بينما يمكن متابعة موقع السائق مباشرة على خرائط Google.",
    },
    features: [
      { en: "Student transportation", ar: "نقل الطلاب" },
      { en: "Driver application", ar: "تطبيق السائق" },
      { en: "Trip management", ar: "إدارة الرحلات" },
      { en: "GPS tracking", ar: "تتبّع GPS" },
      { en: "Google Maps", ar: "خرائط Google" },
      { en: "Live driver location", ar: "موقع السائق المباشر" },
      { en: "Route monitoring", ar: "مراقبة المسارات" },
      { en: "Notifications", ar: "الإشعارات" },
    ],
    apps: [
      {
        name: { en: "Client App", ar: "تطبيق العميل" },
        description: {
          en: "For students and families: registration, route selection, subscriptions, and live trip tracking.",
          ar: "للطلاب وأولياء الأمور: التسجيل واختيار المسار والاشتراكات وتتبّع الرحلة مباشرة.",
        },
        features: [
          { en: "Registration and onboarding", ar: "التسجيل والانضمام" },
          { en: "Route selection", ar: "اختيار المسار" },
          { en: "Subscription management", ar: "إدارة الاشتراكات" },
          { en: "Digital payment receipts", ar: "رفع إيصالات الدفع رقميًا" },
          { en: "Live driver location", ar: "موقع السائق المباشر" },
          { en: "Approval notifications", ar: "إشعارات الموافقة" },
        ],
      },
      {
        name: { en: "Driver App", ar: "تطبيق السائق" },
        description: {
          en: "For drivers: trip management with GPS tracking and route monitoring.",
          ar: "للسائقين: إدارة الرحلات مع تتبّع GPS ومراقبة المسارات.",
        },
        features: [
          { en: "School trip management", ar: "إدارة الرحلات المدرسية" },
          { en: "GPS location sharing", ar: "مشاركة الموقع عبر GPS" },
          { en: "Route monitoring", ar: "مراقبة المسارات" },
          { en: "Trip notifications", ar: "إشعارات الرحلات" },
        ],
      },
    ],
    // PLACEHOLDER: add verified responsibilities.
    responsibilities: [],
    technologies: ["Flutter", "Dart", "Google Maps", "GPS", "REST APIs", "WebSockets", "OneSignal"],
    platforms: ["Android", "iOS"],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.sahl.fayrouz",
      appStore: "https://apps.apple.com/us/app/fayrouz-%D9%81%D9%8A%D8%B1%D9%88%D8%B2/id6756233912",
    },
    appLinks: [
      {
        label: { en: "Client App", ar: "تطبيق العميل" },
        googlePlay: "https://play.google.com/store/apps/details?id=com.sahl.fayrouz",
        appStore: "https://apps.apple.com/us/app/fayrouz-%D9%81%D9%8A%D8%B1%D9%88%D8%B2/id6756233912",
      },
      {
        label: { en: "Driver App", ar: "تطبيق السائق" },
        googlePlay: "https://play.google.com/store/apps/details?id=com.sahl.fayrouze_driver",
        appStore: "https://apps.apple.com/us/app/el-fayrouz-driver/id6790690248",
      },
    ],
    appIcon: "/projects/el-fayrouz/icon.webp",
    screenshots: [
      {
        label: { en: "Client App", ar: "تطبيق العميل" },
        screenshots: storeScreenshots("el-fayrouz", 6, 540, 1080),
      },
      {
        label: { en: "Driver App", ar: "تطبيق السائق" },
        icon: "/projects/el-fayrouz/driver-icon.webp",
        screenshots: storeScreenshots("el-fayrouz", 4, 540, 1080, "driver-"),
      },
    ],
  },
  {
    slug: "droobna",
    name: "Droobna",
    categories: ["transportation"],
    featured: true,
    icon: "car",
    accent: ["#10b981", "#14b8a6"],
    summary: {
      en: "Ride booking app with scheduled rides, live ride tracking, and ride history.",
      ar: "تطبيق لحجز الرحلات مع الرحلات المجدولة وتتبّع الرحلة المباشر وسجل الرحلات.",
    },
    description: {
      en: "Droobna is a transportation app for booking rides manually or scheduling them ahead of time, with maps integration, live ride tracking, ride history, and booking management.",
      ar: "دروبنا تطبيق نقل لحجز الرحلات فورًا أو جدولتها مسبقًا، مع تكامل الخرائط وتتبّع الرحلة مباشرة وسجل الرحلات وإدارة الحجوزات.",
    },
    features: [
      { en: "Manual ride booking", ar: "حجز الرحلات يدويًا" },
      { en: "Scheduled rides", ar: "الرحلات المجدولة" },
      { en: "Ride history", ar: "سجل الرحلات" },
      { en: "Maps integration", ar: "تكامل الخرائط" },
      { en: "Ride tracking", ar: "تتبّع الرحلة" },
      { en: "Booking management", ar: "إدارة الحجوزات" },
    ],
    // PLACEHOLDER: add verified responsibilities.
    responsibilities: [],
    technologies: ["Flutter", "Dart", "Maps", "REST APIs"],
    platforms: ["Android", "iOS"],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.droob.customer",
      appStore: "https://apps.apple.com/us/app/droobna-customer/id6748900710",
    },
    appLinks: [
      {
        label: { en: "Customer App", ar: "تطبيق العملاء" },
        googlePlay: "https://play.google.com/store/apps/details?id=com.droob.customer",
        appStore: "https://apps.apple.com/us/app/droobna-customer/id6748900710",
      },
      {
        label: { en: "Driver App", ar: "تطبيق السائق" },
        googlePlay: "https://play.google.com/store/apps/details?id=com.droobna.driver",
        appStore: "https://apps.apple.com/us/app/droobna-driver/id6748942051",
      },
    ],
    appIcon: "/projects/droobna/icon.webp",
    screenshots: [
      {
        label: { en: "Customer App", ar: "تطبيق العملاء" },
        screenshots: storeScreenshots("droobna", 5, 540, 1080),
      },
      {
        label: { en: "Driver App", ar: "تطبيق السائق" },
        icon: "/projects/droobna/driver-icon.webp",
        screenshots: storeScreenshots("droobna", 6, 540, 1080, "driver-"),
      },
    ],
  },
  {
    slug: "mizan",
    name: "Mizan",
    categories: ["fintech"],
    featured: true,
    icon: "wallet",
    accent: ["#eab308", "#22c55e"],
    summary: {
      en: "Secure financial aggregation platform that unifies bank accounts and real-world assets in one dashboard.",
      ar: "منصة آمنة لتجميع البيانات المالية توحّد الحسابات البنكية والأصول الحقيقية في لوحة واحدة.",
    },
    description: {
      en: "Mizan is a secure financial aggregation platform in Saudi Arabia that combines bank accounts and real-world assets like real estate, gold, and silver into a single dashboard. Through secure Open Banking connections, users can track their finances, monitor net worth, and manage wealth with confidence.",
      ar: "ميزان منصة آمنة لتجميع البيانات المالية في المملكة العربية السعودية، تجمع الحسابات البنكية والأصول الحقيقية مثل العقارات والذهب والفضة في لوحة تحكم واحدة. ومن خلال اتصالات آمنة بالخدمات المصرفية المفتوحة يمكن للمستخدمين تتبّع أموالهم ومراقبة صافي ثرواتهم وإدارتها بثقة.",
    },
    features: [
      { en: "Bank account aggregation", ar: "تجميع الحسابات البنكية" },
      { en: "Secure Open Banking connections", ar: "اتصالات آمنة بالخدمات المصرفية المفتوحة" },
      { en: "Real estate, gold & silver assets", ar: "أصول العقارات والذهب والفضة" },
      { en: "Unified financial dashboard", ar: "لوحة مالية موحّدة" },
      { en: "Net worth monitoring", ar: "مراقبة صافي الثروة" },
      { en: "Wealth management", ar: "إدارة الثروة" },
    ],
    // PLACEHOLDER: add verified responsibilities and the exact tech stack.
    responsibilities: [],
    technologies: ["Flutter", "Dart"],
    platforms: ["Android", "iOS"],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.sahl.mizan",
      appStore: "https://apps.apple.com/us/app/mizan-%D9%85%D9%8A%D8%B2%D8%A7%D9%86/id6756309010",
    },
    appIcon: "/projects/mizan/icon.webp",
    screenshots: [{ screenshots: storeScreenshots("mizan", 6, 540, 1080) }],
  },
  {
    slug: "wakkt",
    name: "WAKKT",
    categories: ["hr"],
    featured: true,
    icon: "badge",
    accent: ["#6366f1", "#0ea5e9"],
    summary: {
      en: "Mobile and Desktop app that simplifies employee identification, verification, and HR workflows.",
      ar: "تطبيق للجوّال وسطح المكتب يبسّط التحقق من هوية الموظفين وإجراءات الموارد البشرية.",
    },
    description: {
      en: "WAKKT is a Mobile and Desktop app that simplifies employee identification and verification. It streamlines HR processes with features like attendance tracking, productivity insights, and secure data protection, enhancing efficiency and security within the company.",
      ar: "WAKKT تطبيق للجوّال وسطح المكتب يبسّط التعرّف على الموظفين والتحقق منهم، ويسهّل إجراءات الموارد البشرية بميزات مثل تتبّع الحضور ورؤى الإنتاجية وحماية البيانات، مما يعزز الكفاءة والأمان داخل الشركة.",
    },
    features: [
      { en: "Employee identification & verification", ar: "التعرّف على الموظفين والتحقق منهم" },
      { en: "Attendance tracking", ar: "تتبّع الحضور" },
      { en: "Productivity insights", ar: "رؤى الإنتاجية" },
      { en: "Secure data protection", ar: "حماية آمنة للبيانات" },
      { en: "Mobile and Desktop support", ar: "دعم الجوّال وسطح المكتب" },
    ],
    // PLACEHOLDER: add verified responsibilities and the exact tech stack.
    responsibilities: [],
    technologies: ["Flutter", "Dart"],
    platforms: ["Android", "iOS", "Desktop"],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.zetaton.wakkt",
      appStore: "https://apps.apple.com/us/app/wakkt/id6463806342",
    },
    appIcon: "/projects/wakkt/icon.webp",
    screenshots: [{ screenshots: storeScreenshots("wakkt", 4, 499, 1080) }],
  },
  {
    slug: "natural-solutions",
    name: "Natural Solutions",
    categories: ["services"],
    featured: false,
    icon: "sparkles",
    accent: ["#0ea5e9", "#22d3ee"],
    summary: {
      en: "Laundry service app for washing clothes, carpets, and cars.",
      ar: "تطبيق خدمات غسيل للملابس والسجاد والسيارات.",
    },
    description: {
      en: "A laundry service app that helps customers wash clothes, carpets, and cars, offering high-quality cleaning with various detergents at affordable prices.",
      ar: "تطبيق خدمات غسيل يساعد العملاء على غسل الملابس والسجاد والسيارات، ويقدّم تنظيفًا عالي الجودة بمنظفات متنوعة وبأسعار مناسبة.",
    },
    features: [
      { en: "Clothes, carpet & car cleaning", ar: "تنظيف الملابس والسجاد والسيارات" },
      { en: "Service ordering", ar: "طلب الخدمات" },
      { en: "Multiple detergent options", ar: "خيارات منظفات متعددة" },
    ],
    responsibilities: [
      {
        en: "Developed the laundry service app for Android and iOS.",
        ar: "تطوير تطبيق خدمات الغسيل لنظامي Android وiOS.",
      },
    ],
    technologies: ["Flutter", "Dart"],
    platforms: ["Android", "iOS"],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.sahlsolution.eya_laundry",
      appStore: "https://apps.apple.com/us/app/inatural-services/id6475007739",
    },
    appIcon: "/projects/natural-solutions/icon.webp",
    screenshots: [{ screenshots: storeScreenshots("natural-solutions", 6, 540, 1080) }],
  },
  {
    slug: "ghassal",
    name: "Ghassal",
    categories: ["services"],
    featured: false,
    icon: "sparkles",
    accent: ["#7c3aed", "#a855f7"],
    summary: {
      en: "Home and car cleaning service app — from order placement to service completion.",
      ar: "تطبيق خدمات تنظيف المنازل والسيارات — من تقديم الطلب حتى إتمام الخدمة.",
    },
    description: {
      en: "Ghassal is a service app that assists customers with home and car cleaning, providing a seamless experience from order placement to service completion. It ships as a customer app and a driver app.",
      ar: "غسّال تطبيق خدمات يساعد العملاء في تنظيف المنازل والسيارات، ويوفّر تجربة سلسة من تقديم الطلب حتى إتمام الخدمة. ويتكوّن من تطبيق للعملاء وتطبيق للسائقين.",
    },
    features: [
      { en: "Home cleaning services", ar: "خدمات تنظيف المنازل" },
      { en: "Car cleaning services", ar: "خدمات تنظيف السيارات" },
      { en: "End-to-end order flow", ar: "رحلة طلب متكاملة" },
    ],
    responsibilities: [
      {
        en: "Developed the Ghassal service app.",
        ar: "تطوير تطبيق الخدمات غسّال.",
      },
    ],
    technologies: ["Flutter", "Dart"],
    platforms: ["Android", "iOS"],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.sahlsolution.ghassal_laundry_client",
      appStore: "https://apps.apple.com/us/app/%D8%BA%D8%B3-%D8%A7%D9%84-ghassal/id6502697090",
    },
    appLinks: [
      {
        label: { en: "Customer App", ar: "تطبيق العملاء" },
        googlePlay: "https://play.google.com/store/apps/details?id=com.sahlsolution.ghassal_laundry_client",
        appStore: "https://apps.apple.com/us/app/%D8%BA%D8%B3-%D8%A7%D9%84-ghassal/id6502697090",
      },
      {
        label: { en: "Driver App", ar: "تطبيق السائق" },
        googlePlay: "https://play.google.com/store/apps/details?id=com.sahlsolution.ghassal.driver",
        appStore:
          "https://apps.apple.com/us/app/%D8%BA%D8%B3-%D8%A7%D9%84-%D8%B3%D8%A7%D8%A6%D9%82-ghassal-driver/id6502642160",
      },
    ],
    appIcon: "/projects/ghassal/icon.webp",
    screenshots: [
      {
        label: { en: "Customer App", ar: "تطبيق العملاء" },
        screenshots: storeScreenshots("ghassal", 5, 500, 1080),
      },
      {
        label: { en: "Driver App", ar: "تطبيق السائق" },
        icon: "/projects/ghassal/driver-icon.webp",
        screenshots: storeScreenshots("ghassal", 5, 540, 1080, "driver-"),
      },
    ],
  },
  {
    slug: "lundria",
    name: "Lundria",
    categories: ["services"],
    featured: false,
    icon: "sparkles",
    accent: ["#1d4ed8", "#0ea5e9"],
    summary: {
      en: "Home and car cleaning service app — from order placement to service completion.",
      ar: "تطبيق خدمات تنظيف المنازل والسيارات — من تقديم الطلب حتى إتمام الخدمة.",
    },
    description: {
      en: "Lundria is a service app that assists customers with home and car cleaning, providing a seamless experience from order placement to service completion. It ships as a customer app and a driver app.",
      ar: "لاندريا تطبيق خدمات يساعد العملاء في تنظيف المنازل والسيارات، ويوفّر تجربة سلسة من تقديم الطلب حتى إتمام الخدمة. ويتكوّن من تطبيق للعملاء وتطبيق للسائقين.",
    },
    features: [
      { en: "Home cleaning services", ar: "خدمات تنظيف المنازل" },
      { en: "Car cleaning services", ar: "خدمات تنظيف السيارات" },
      { en: "End-to-end order flow", ar: "رحلة طلب متكاملة" },
    ],
    responsibilities: [
      {
        en: "Developed the Lundria service app.",
        ar: "تطوير تطبيق الخدمات لاندريا.",
      },
    ],
    technologies: ["Flutter", "Dart"],
    platforms: ["Android", "iOS"],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.sahlsolution.laundrya.client",
      appStore: "https://apps.apple.com/us/app/lundria-%D9%84%D8%A7%D9%86%D8%AF%D8%B1%D9%8A%D8%A7/id6738888015",
    },
    appLinks: [
      {
        label: { en: "Customer App", ar: "تطبيق العملاء" },
        googlePlay: "https://play.google.com/store/apps/details?id=com.sahlsolution.laundrya.client",
        appStore: "https://apps.apple.com/us/app/lundria-%D9%84%D8%A7%D9%86%D8%AF%D8%B1%D9%8A%D8%A7/id6738888015",
      },
      {
        label: { en: "Driver App", ar: "تطبيق السائق" },
        googlePlay: "https://play.google.com/store/apps/details?id=com.sahlsolution.laundryadriver",
        appStore:
          "https://apps.apple.com/us/app/lundria-driver-%D9%84%D8%A7%D9%86%D8%AF%D8%B1%D9%8A%D8%A7-%D8%B3%D8%A7%D8%A6%D9%82/id6739209483",
      },
    ],
    appIcon: "/projects/lundria/icon.webp",
    screenshots: [
      {
        label: { en: "Customer App", ar: "تطبيق العملاء" },
        screenshots: storeScreenshots("lundria", 5, 540, 1080),
      },
      {
        label: { en: "Driver App", ar: "تطبيق السائق" },
        icon: "/projects/lundria/driver-icon.webp",
        screenshots: storeScreenshots("lundria", 6, 540, 1080, "driver-"),
      },
    ],
  },
  {
    slug: "hls",
    name: "HLS (Al Horreya)",
    categories: ["social"],
    featured: false,
    icon: "users",
    accent: ["#4338ca", "#f43f5e"],
    summary: {
      en: "School community app for reconnecting with old classmates, with exclusive offers and a jobs section.",
      ar: "تطبيق لمجتمع المدرسة للتواصل من جديد مع زملاء الدراسة القدامى، مع عروض حصرية وقسم للوظائف.",
    },
    description: {
      en: "HLS (Al Horreya) is a social platform by MIND for reuniting with old classmates and staying connected with your school community — reminiscing about school days, planning reunions, or simply keeping in touch. The app also offers users exclusive offers and deals, plus a dedicated jobs section with opportunities across various industries.",
      ar: "HLS (الحرية) منصة اجتماعية من MIND للمّ الشمل مع زملاء الدراسة القدامى والبقاء على تواصل مع مجتمع المدرسة، سواء لاستعادة ذكريات أيام الدراسة أو التخطيط للقاءات أو مجرد البقاء على اتصال. كما يقدّم التطبيق عروضًا وصفقات حصرية للمستخدمين، إلى جانب قسم مخصّص للوظائف يضم فرصًا في مختلف المجالات.",
    },
    features: [
      { en: "Reconnect with old classmates", ar: "التواصل مع زملاء الدراسة القدامى" },
      { en: "School community", ar: "مجتمع المدرسة" },
      { en: "Reunion planning", ar: "التخطيط للقاءات" },
      { en: "Exclusive offers and deals", ar: "عروض وصفقات حصرية" },
      { en: "Jobs section", ar: "قسم الوظائف" },
      { en: "Networking", ar: "بناء العلاقات المهنية" },
    ],
    // PLACEHOLDER: add verified responsibilities.
    responsibilities: [],
    technologies: ["Flutter", "Dart"],
    platforms: ["Android", "iOS"],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.mind.alhorreya",
      appStore: "https://apps.apple.com/us/app/hls/id6742778664",
    },
    appIcon: "/projects/hls/icon.webp",
    screenshots: [{ screenshots: storeScreenshots("hls", 5, 540, 1080) }],
  },
  {
    slug: "i-honey-herb",
    name: "I Honey Herb",
    categories: ["e-commerce"],
    featured: false,
    icon: "leaf",
    accent: ["#84cc16", "#f59e0b"],
    summary: {
      en: "Shopping app for natural products and herbs with personalized recommendations.",
      ar: "تطبيق تسوّق للمنتجات الطبيعية والأعشاب مع توصيات مخصّصة.",
    },
    description: {
      en: "Discover a wide range of high-quality natural products and herbs. The app offers personalized recommendations, secure shopping, and fast delivery, while supporting eco-friendly practices.",
      ar: "اكتشف مجموعة واسعة من المنتجات الطبيعية والأعشاب عالية الجودة. يوفّر التطبيق توصيات مخصّصة وتسوّقًا آمنًا وتوصيلًا سريعًا مع دعم الممارسات الصديقة للبيئة.",
    },
    features: [
      { en: "Natural products catalog", ar: "كتالوج المنتجات الطبيعية" },
      { en: "Personalized recommendations", ar: "توصيات مخصّصة" },
      { en: "Secure shopping", ar: "تسوّق آمن" },
      { en: "Fast delivery", ar: "توصيل سريع" },
    ],
    // PLACEHOLDER: add verified responsibilities.
    responsibilities: [],
    technologies: ["Flutter", "Dart"],
    platforms: ["Android", "iOS"],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.mind.i_honey_herb",
      appStore: "https://apps.apple.com/app/i-honey-herb/id6502867691",
    },
    appIcon: "/projects/i-honey-herb/icon.webp",
    screenshots: [{ screenshots: storeScreenshots("i-honey-herb", 6, 608, 1080) }],
  },
  {
    slug: "infancia",
    name: "Infancia",
    categories: ["education"],
    featured: false,
    icon: "baby",
    accent: ["#f472b6", "#a78bfa"],
    summary: {
      en: "All-in-one nursery management app for administrators, teachers, and parents.",
      ar: "تطبيق متكامل لإدارة الحضانات للإداريين والمعلمين وأولياء الأمور.",
    },
    description: {
      en: "Infancia is an all-in-one nursery management app that empowers administrators to efficiently manage nursery operations, enables teachers to track and report on children's progress, and keeps parents connected to their child's daily activities.",
      ar: "Infancia تطبيق متكامل لإدارة الحضانات يمكّن الإداريين من إدارة العمليات بكفاءة، ويتيح للمعلمين متابعة تقدّم الأطفال وإعداد التقارير، ويبقي أولياء الأمور على اطلاع بأنشطة أطفالهم اليومية.",
    },
    features: [
      { en: "Nursery operations management", ar: "إدارة عمليات الحضانة" },
      { en: "Child progress tracking & reports", ar: "متابعة تقدّم الأطفال والتقارير" },
      { en: "Parent daily activity updates", ar: "تحديثات الأنشطة اليومية لأولياء الأمور" },
      { en: "Role-based experiences", ar: "تجارب حسب الدور" },
    ],
    // PLACEHOLDER: add verified responsibilities.
    responsibilities: [],
    technologies: ["Flutter", "Dart"],
    platforms: ["Android", "iOS"],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.mind.new_infancia",
      appStore: "https://apps.apple.com/app/infancia/id6667117096",
    },
    appIcon: "/projects/infancia/icon.webp",
    screenshots: [{ screenshots: storeScreenshots("infancia", 6, 608, 1080) }],
  },
];

/**
 * Project categories double as the business domains shown in the About section and the
 * hero stats, so a new project's categories update them automatically.
 */
export const categoryLabels: Record<ProjectCategory, Localized> = {
  "food-delivery": { en: "Food Delivery", ar: "توصيل الطعام" },
  "e-commerce": { en: "E-Commerce & Marketplaces", ar: "التجارة الإلكترونية والأسواق الرقمية" },
  transportation: { en: "Transportation & Ride Booking", ar: "النقل وحجز الرحلات" },
  education: { en: "Education & Childcare", ar: "التعليم ورعاية الأطفال" },
  fintech: { en: "FinTech", ar: "التقنية المالية" },
  hr: { en: "HR & Workforce", ar: "الموارد البشرية وشؤون الموظفين" },
  services: { en: "Laundry & Cleaning Services", ar: "خدمات الغسيل والتنظيف" },
  social: { en: "Social Networking", ar: "التواصل الاجتماعي" },
};

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getUsedCategories(): ProjectCategory[] {
  const used = new Set(projects.flatMap((project) => project.categories));
  return (Object.keys(categoryLabels) as ProjectCategory[]).filter((category) => used.has(category));
}

export type Domain = { category: ProjectCategory; label: Localized; projects: Project[] };

/** Business domains with the projects in each, in `categoryLabels` order. */
export function getDomains(): Domain[] {
  return getUsedCategories().map((category) => ({
    category,
    label: categoryLabels[category],
    projects: projects.filter((project) => project.categories.includes(category)),
  }));
}
