// All content verified from actual source code via Claude Code.
// No fabricated metrics or claims.

export const PROFILE = {
  name: "Kanaparthi Rahul",
  title: "Backend Engineer",
  location: "Hyderabad, IN",
  availability: "Hyderabad · Bangalore · Chennai · Remote",
  email: "kanaparthirahul5969@gmail.com",
  github: "Chintucode",
  githubUrl: "https://github.com/Chintucode",
  linkedin: "rahul-kanaparthi",
  linkedinUrl: "https://www.linkedin.com/in/rahul-kanaparthi",
  phone: "+91 90303 07801",
  phoneRaw: "+919030307801",
};

export const PROJECTS = [
  {
    id: "kr-gold",
    index: "01",
    name: "KR Gold Mobile",
    meta: "Mobile ERP · React Native · Firebase",
    year: "2026",
    githubUrl: "https://github.com/Chintucode/kr-gold-mobile",
    tagline:
      "Gold exchange ERP for KR Jewellers — manages old-gold intake, ornament billing, and customer dues.",
    accent: "#1D4ED8",
    screenshots: [
      {
        src: "/case-studies/kr-gold-dashboard.jpg",
        caption: "Dashboard · live 24K rate, quick actions, stats",
        type: "phone",
      },
      {
        src: "/case-studies/kr-gold-orders-list.jpg",
        caption: "Orders · filter, search, status tabs",
        type: "phone",
      },
      {
        src: "/case-studies/kr-gold-order.jpg",
        caption: "Order details · Bill 2 settlement flow",
        type: "phone",
      },
      {
        src: "/case-studies/kr-gold-bill.jpg",
        caption: "Full bill · WhatsApp-ready receipt",
        type: "phone",
      },
    ],
    tags: [
      "Expo SDK 54",
      "React Native 0.81.5",
      "React 19.1",
      "TypeScript 5.9.2",
      "Firebase 12.12",
      "Reanimated 4.1",
    ],
    description:
      "A production mobile ERP that replaced the paper-based billing system at my family's jewellery shop. Bill 1 captures a customer dropping off old gold — recording item weights, customer info and the new ornament names — then generates a receipt PDF. Bill 2 fires when the ornament is ready: it computes actual weight, wastage, stone and labour charges, and the final settlement in due gold or cash, producing a shareable bill. The app also tracks live gold rates, active order stats, dues, and customer-level payment history across orders.",
    architecture: [
      {
        k: "Routing",
        v: "Expo Router v6 file-based — 7 bottom tabs (Home, Orders, New Order, Reports, Settings, Customers, Gallery) plus a login screen",
      },
      {
        k: "Database",
        v: "Cloud Firestore — users/{uid}/orders and users/{uid}/settings, with onSnapshot real-time reads",
      },
      {
        k: "Auth",
        v: "Firebase Auth — email/password + Google Sign-In, persisted via AsyncStorage",
      },
      {
        k: "Output",
        v: "expo-print + expo-sharing — PDF receipts and bills shared straight to WhatsApp",
      },
      {
        k: "Deployment",
        v: "Local Expo dev build, com.krgold.app Android package, New Architecture enabled",
      },
    ],
  },
  {
    id: "life-os",
    index: "02",
    name: "Life OS",
    meta: "Personal OS · Spring Boot · Gemini AI",
    year: "2026",
    githubUrl: "https://github.com/Chintucode/life-os",
    tagline:
      "Personal operating system — tracks habits, finances, journaling and wellness with AI-powered insights.",
    accent: "#1D4ED8",
    screenshots: [
      {
        src: "/case-studies/life-os-dark.png",
        caption: "Today · dark mode",
        type: "desktop",
      },
      {
        src: "/case-studies/life-os-light.png",
        caption: "Habits · Pulse page, light mode",
        type: "desktop",
      },
    ],
    tags: [
      "Spring Boot 3.5.11",
      "Java 17",
      "MySQL 8",
      "Spring Security + JWT",
      "Gemini 2.5 Flash",
      "PWA",
    ],
    description:
      "A secure REST backend exposing 17 controllers across habits, expenses, wallet, debt, journaling with mood and images, AI-summarised bookmarks, and a wishlist. The Gemini layer handles text classification, aura scoring, voice transcription in English and Telugu, insight generation, and an AI coach that writes monthly letters and answers prompts. A Vanilla-JS PWA with 16 page modules — dashboard, pulse, journal, treasury, bookmarks, aura, reflections, yearly mirror and more — renders the whole thing as a single-page app served directly from Spring Boot's static folder.",
    architecture: [
      {
        k: "Routing",
        v: "Spring MVC /api/** for REST; SPA hash/pushState routing across 16 frontend page modules",
      },
      {
        k: "Database",
        v: "MySQL 8 with Hibernate — 21 JPA entities spanning habits, finances, journaling, wellness and AI usage",
      },
      {
        k: "Auth",
        v: "Stateless JWT (JJWT) with 10-hour expiry; a JwtFilter guards every /api/** route except auth",
      },
      {
        k: "AI Layer",
        v: "Gemini 2.5 Flash via raw REST — classify, aura-score, transcribe, polish, parse-debt, insights and coach",
      },
      {
        k: "Deployment",
        v: "Self-hosted Spring Boot JAR on port 8080; env-driven config for DB, Gemini and JWT secrets",
      },
    ],
  },
];

export const STACK = [
  "Java 17",
  "Spring Boot 3.5",
  "MySQL 8",
  "Spring Security / JWT",
  "Gemini 2.5",
  "React Native 0.81",
  "TypeScript 5.9",
  "Firebase Firestore",
  "Expo SDK 54",
];
