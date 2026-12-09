const TECH = {
  nextjs: { name: "Next.js", logo: "/assets/images/brand/nextjs.svg" },
  nodejs: { name: "Node.js", logo: "/assets/images/brand/nodejs.png" },
  nestjs: { name: "NestJS", logo: "/assets/images/brand/nestjs.svg" },
  postgres: {
    name: "PostgreSQL",
    logo: "/assets/images/brand/postgresql-type.svg",
  },
  typescript: {
    name: "TypeScript",
    logo: "/assets/images/brand/typescript.svg",
  },
  reactNative: {
    name: "React Native",
    logo: "/assets/images/brand/react-native.svg",
  },
  graphql: { name: "GraphQL", logo: "/assets/images/brand/graphql.svg" },
  vuejs: { name: "Vue.js", logo: "/assets/images/brand/vuejs.svg" },
  express: { name: "Express", logo: "/assets/images/brand/express.png" },
};

export const PROJECT_DETAILS = {
  oasisThemesWeb: {
    url: "/details/oasis-themes",
    pageTitle: "Oasis Themes",
    title: "Oasis Themes — Modern Template Marketplace",
    subtitle:
      "Curated theme platform offering multiple modern, production-ready templates for $5 each.",
    projectType: "Web Application",
    layout: "web",
    client: "Oasis Themes",
    heroImage: "/assets/images/portfolio/oasis-themes/oasis-themes-hero.jpg",
    description:
      "Oasis Themes is a modern theme marketplace where creators, startups, and developers can discover and purchase multiple handcrafted website templates for just $5 each. Built for speed and visual polish, the platform showcases interactive live demos, instant downloads, and clean React & TypeScript architectures.",
    highlights: [
      "Multiple Modern Themes at $5 Each",
      "Interactive Live Demo Previews",
      "Production-Ready React & TypeScript Templates",
      "Seamless Browse, Cart & Checkout Experience",
    ],
    links: [
      {
        label: "Visit Website",
        url: "https://www.oasisthemes.com/",
        kind: "web",
      },
    ],
    techStack: [TECH.nextjs, TECH.typescript, TECH.nodejs, TECH.postgres],
    screenshots: [
      {
        label: "Oasis Themes Showcase",
        imgSrc: "/assets/images/portfolio/oasis-themes/oasis-themes-hero.jpg",
      },
    ],
  },

  yojakWeb: {
    url: "/details/yojak-web",
    pageTitle: "Yojak — Project Management",
    title: "Yojak — Project Management & Team Workspace",
    subtitle:
      "All-in-one project management tool built for small and mid-sized businesses.",
    projectType: "Web Application",
    layout: "web",
    client: "Yojak",
    heroImage: "/assets/images/portfolio/yojak/yojak-hero.jpg",
    description:
      "Yojak is a unified project management and team collaboration tool designed specifically for small and mid-sized businesses. It brings projects, tasks, collaborative voice docs, calendars, and live progress reports into a single fast workspace so teams stay aligned without juggling multiple tools.",
    highlights: [
      "Built for Small & Mid-Sized Businesses",
      "Real-Time Task & Project Tracking",
      "Collaborative Voice Docs & Live Reports",
      "Unified All-in-One Team Workspace",
    ],
    links: [
      {
        label: "Visit Website",
        url: "https://yojak.app/",
        kind: "web",
      },
    ],
    techStack: [TECH.nextjs, TECH.nestjs, TECH.postgres, TECH.typescript],
    screenshots: [
      {
        label: "Yojak Workspace Hero",
        imgSrc: "/assets/images/portfolio/yojak/yojak-hero.jpg",
      },
    ],
  },

  saarthiApp: {
    url: "/details/saarthi-app",
    pageTitle: "Saarthi App",
    title: "Saarthi — 1-on-1 Voice Call & Messaging App",
    subtitle:
      "Currently in development: private one-on-one voice calling and messaging app to connect with verified experts.",
    projectType: "App Development (In Development)",
    layout: "mobile",
    client: "Saarthi",
    heroImage: "/assets/images/portfolio/saarthi-app/saarthi-features.jpg",
    description:
      "Saarthi is an upcoming mobile application currently in active development. Designed as a safe, private, and supportive space, it enables users to find and connect with verified experts, listeners, and counselors through seamless one-on-one voice calls and real-time messaging.",
    highlights: [
      "1-on-1 Private Voice Calling with Experts",
      "Real-Time Encrypted Messaging & Chat",
      "Verified Expert & Listener Discovery",
      "Currently in Active Development",
    ],
    links: [],
    techStack: [TECH.reactNative, TECH.nodejs, TECH.nestjs, TECH.postgres],
    screenshots: [
      {
        label: "Saarthi Core Experience",
        imgSrc: "/assets/images/portfolio/saarthi-app/saarthi-features.jpg",
      },
      {
        label: "Saarthi Welcome Screen",
        imgSrc: "/assets/images/portfolio/saarthi-app/saarthi-splash.jpg",
      },
    ],
  },

  uzerKhanWeb: {
    url: "/details/uzerkhan-web",
    pageTitle: "Uzer Khan Portfolio",
    title: "Uzer Khan Filmmaker Portfolio Web Application",
    subtitle: "Custom filmmaking portfolio web experience crafted for Uzer Khan.",
    projectType: "Web Application",
    layout: "web",
    client: "Uzer Khan",
    heroImage: "/assets/images/portfolio/uzerkhan/uzerkhan-hero-stage.jpg",
    description:
      "The Uzer Khan Portfolio Web Application is a visually captivating and highly responsive platform built for creative filmmaker Uzer Khan. Designed to showcase diverse visual storytelling across commercials, music videos, sports, automobiles, lifestyle, humour, social films, and behind-the-scenes work, the platform pairs category-based filtering with smooth transitions and fast cross-device performance.",
    highlights: [
      "Genre-Based Video Portfolio Filtering",
      "Responsive Editorial Showcase UI",
      "Smooth Transition & Playback Experience",
      "Full-Stack Next.js & NestJS Architecture",
    ],
    links: [
      {
        label: "Visit Website",
        url: "https://uzerkhan.com/",
        kind: "web",
      },
    ],
    techStack: [TECH.nextjs, TECH.nestjs, TECH.postgres, TECH.typescript],
    screenshots: [
      {
        label: "Stage Hero Showcase",
        imgSrc: "/assets/images/portfolio/uzerkhan/uzerkhan-hero-stage.jpg",
      },
      {
        label: "Sunset Reel Hero",
        imgSrc: "/assets/images/portfolio/uzerkhan/uzerkhan-hero-sunset.jpg",
      },
      {
        label: "Minimal Dark Title",
        imgSrc: "/assets/images/portfolio/uzerkhan/uzerkhan-hero-dark.png",
      },
      {
        label: "Portfolio Showcase",
        imgSrc: "/assets/images/portfolio/uzerkhan/uzerkhan-portfolio.png",
      },
    ],
  },

  eAuctionsHubWeb: {
    url: "/details/euactionshub-web",
    pageTitle: "EAuctionsHub Web Application",
    title: "EAuctionsHub Web Application",
    subtitle: "Verified bank auction discovery and search platform built by Aperra Solutions.",
    projectType: "Web Application",
    layout: "web",
    client: "EAuctionsHub",
    heroImage:
      "/assets/images/portfolio/eauctionshub-web/eauctionshub-home-updated.jpg",
    description:
      "EAuctionsHub helps buyers and investors discover verified bank auctions for flats, houses, machinery, offices, shops, and bungalows. It features multi-criteria search filters across city, asset type, bank, and budget range, paired with a tiered membership model that unlocks full auction dossiers for subscribed members while keeping public previews engaging.",
    highlights: [
      "City, Bank & Budget Multi-Filter Search",
      "Tiered Membership & Blurred Preview Gate",
      "Scalable Next.js & PostgreSQL Backend",
      "Responsive Cross-Device Auction Cards",
    ],
    links: [
      {
        label: "Visit Website",
        url: "https://eauctionshub.com/",
        kind: "web",
      },
    ],
    techStack: [
      TECH.nextjs,
      TECH.nodejs,
      TECH.nestjs,
      TECH.postgres,
      TECH.typescript,
    ],
    screenshots: [
      {
        label: "EAuctionsHub Home & Search",
        imgSrc:
          "/assets/images/portfolio/eauctionshub-web/eauctionshub-home-updated.jpg",
      },
      {
        label: "Featured Listings View",
        imgSrc: "/assets/images/portfolio/eauctionshub-web/eauctionshub-home-2.png",
      },
      {
        label: "Advanced Auction Search",
        imgSrc: "/assets/images/portfolio/eauctionshub-web/eauctionshub-search.png",
      },
      {
        label: "Auction Detail Overview",
        imgSrc:
          "/assets/images/portfolio/eauctionshub-web/eauctionshub-auction-detail-1.png",
      },
      {
        label: "Property Specifications & Access",
        imgSrc:
          "/assets/images/portfolio/eauctionshub-web/eauctionshub-auction-detail-2.png",
      },
    ],
  },

  eAuctionsHubApp: {
    url: "/details/euactionshub-app",
    pageTitle: "EAuctionsHub App",
    title: "EAuctionsHub App (Android & iOS)",
    subtitle: "Mobile-first bank auction explorer built for iOS and Android.",
    projectType: "Mobile Application (Android & iOS)",
    layout: "mobile",
    client: "EAuctionsHub",
    heroImage:
      "/assets/images/portfolio/eauctionshub-app/eauctionshub-app-home.webp",
    description:
      "The EAuctionsHub mobile application brings the complete bank auction marketplace to iOS and Android devices. Users can filter verified listings by city, bank, asset category, and budget range, while premium subscribers unlock complete auction documents and details directly inside the app.",
    highlights: [
      "Cross-Platform iOS & Android App",
      "Real-Time City, Bank & Price Filtering",
      "Premium Subscription Content Unlocking",
      "Fast Mobile-First Auction Browsing",
    ],
    links: [
      {
        label: "Google Play (Android)",
        url: "https://play.google.com/store/apps/details?id=com.diliplovevanshi.exporouterexample&pli=1",
        kind: "app",
      },
      {
        label: "Apple App Store (iOS)",
        url: "https://apps.apple.com/in/app/e-auctionshub/id6742784366",
        kind: "app",
      },
    ],
    techStack: [
      TECH.reactNative,
      TECH.nodejs,
      TECH.nestjs,
      TECH.postgres,
      TECH.typescript,
    ],
    screenshots: [
      {
        label: "Auction Home Feed",
        imgSrc:
          "/assets/images/portfolio/eauctionshub-app/eauctionshub-app-home.webp",
      },
      {
        label: "Search & Advanced Filters",
        imgSrc:
          "/assets/images/portfolio/eauctionshub-app/eauctionshub-app-search.webp",
      },
      {
        label: "Verified Asset Listings",
        imgSrc:
          "/assets/images/portfolio/eauctionshub-app/eauctionshub-app-listings.webp",
      },
      {
        label: "Auction Property Details",
        imgSrc:
          "/assets/images/portfolio/eauctionshub-app/eauctionshub-app-details.webp",
      },
    ],
  },

  rojgarManpowerApp: {
    url: "/details/rojgar-manpower-app",
    pageTitle: "Simply Rojgar Manpower App",
    title: "Simply Rojgar Manpower App (Android & iOS)",
    subtitle: "Accessible multilingual job-search platform made for Simply Rojgar.",
    projectType: "Mobile Application (Android & iOS)",
    layout: "mobile",
    client: "Simply Rojgar",
    heroImage:
      "/assets/images/portfolio/rojgar-manpower-app/simply-rojgar-manpower-app-web-page-english.png",
    description:
      "Built for daily-wage earners, skilled tradespeople, and facility workers across India, the Simply Rojgar Manpower App connects job seekers with 100% verified employers across housekeeping, delivery, construction, and security roles. Featuring local Indian language support, one-click applications without resumes, and live job alerts, it makes mobile hiring effortless.",
    highlights: [
      "One-Click Apply Without Resumes",
      "Multi-Language Indian Localization",
      "100% Verified Employer Listings",
      "Real-Time Job Alerts & Tracking",
    ],
    links: [
      {
        label: "Google Play (Android)",
        url: "https://play.google.com/store/apps/details?id=com.aperasoftgmail.rojgaremployee&hl=en",
        kind: "app",
      },
      {
        label: "Apple App Store (iOS)",
        url: "https://apps.apple.com/in/app/simply-rojgar-manpower-app/id6739622694",
        kind: "app",
      },
    ],
    techStack: [
      TECH.reactNative,
      TECH.nodejs,
      TECH.nestjs,
      TECH.graphql,
      TECH.postgres,
      TECH.typescript,
    ],
    screenshots: [
      {
        label: "Onboarding & Language Choice",
        imgSrc:
          "/assets/images/portfolio/rojgar-manpower-app/rojgar-manpower-app-1.png",
      },
      {
        label: "Nearby Job Discovery",
        imgSrc:
          "/assets/images/portfolio/rojgar-manpower-app/rojgar-manpower-app-2.png",
      },
      {
        label: "Role Categories & Search",
        imgSrc:
          "/assets/images/portfolio/rojgar-manpower-app/rojgar-manpower-app-3.png",
      },
      {
        label: "One-Click Application Flow",
        imgSrc:
          "/assets/images/portfolio/rojgar-manpower-app/rojgar-manpower-app-4.png",
      },
      {
        label: "Application Status Tracking",
        imgSrc:
          "/assets/images/portfolio/rojgar-manpower-app/rojgar-manpower-app-5.png",
      },
    ],
  },

  rojgarManpowerHiringApp: {
    url: "/details/rojgar-manpower-hiring-app",
    pageTitle: "Simply Rojgar Manpower Hiring App",
    title: "Rojgar Manpower Hiring App (Android & iOS)",
    subtitle: "Enterprise & facility recruitment app built for Simply Rojgar.",
    projectType: "Mobile Application (Android & iOS)",
    layout: "mobile",
    client: "Simply Rojgar",
    heroImage:
      "/assets/images/portfolio/rojgar-manpower-hiring-app/simply-rojgar-manpower-hiring-web-page.png",
    description:
      "The Simply Rojgar Manpower Hiring App streamlines workforce recruitment for businesses and facility managers across India. Employers can post openings in seconds, filter verified skilled, semi-skilled, and unskilled candidates across housekeeping, security, delivery, hospitality, and technical services, and hire faster through one trusted mobile workflow.",
    highlights: [
      "Rapid Employer Job Posting Flow",
      "Verified Applicant Filtering & Shortlisting",
      "Built for Facility & Enterprise Hiring",
      "GraphQL + NestJS Real-Time Backend",
    ],
    links: [
      {
        label: "Apple App Store (iOS)",
        url: "https://apps.apple.com/in/app/simply-rojgar-manpower-hiring/id6739197805",
        kind: "app",
      },
    ],
    techStack: [
      TECH.reactNative,
      TECH.nodejs,
      TECH.nestjs,
      TECH.graphql,
      TECH.postgres,
      TECH.typescript,
    ],
    screenshots: [
      {
        label: "Employer Dashboard",
        imgSrc:
          "/assets/images/portfolio/rojgar-manpower-hiring-app/rojgar-manpower-hiring-app-1.png",
      },
      {
        label: "Quick Job Posting",
        imgSrc:
          "/assets/images/portfolio/rojgar-manpower-hiring-app/rojgar-manpower-hiring-app-2.png",
      },
      {
        label: "Candidate Filtering",
        imgSrc:
          "/assets/images/portfolio/rojgar-manpower-hiring-app/rojgar-manpower-hiring-app-3.png",
      },
      {
        label: "Applicant Profiles",
        imgSrc:
          "/assets/images/portfolio/rojgar-manpower-hiring-app/rojgar-manpower-hiring-app-4.png",
      },
      {
        label: "Hiring Pipeline",
        imgSrc:
          "/assets/images/portfolio/rojgar-manpower-hiring-app/rojgar-manpower-hiring-app-5.png",
      },
    ],
  },

  folderOneWeb: {
    url: "/details/folder-one-web",
    pageTitle: "Folder One Web",
    title: "Folder One Web Application",
    subtitle: "Supplier-to-enterprise document management platform built for BeamDigital.",
    projectType: "Web Application",
    layout: "web",
    client: "beamdigital",
    clientUrl: "https://www.beamdigital.eu/",
    heroImage: "/assets/images/portfolio/folder-one-web/image1.png",
    description:
      "An advanced document management web application tailored for seamless collaboration between suppliers and companies. Built to organize, share, and track critical operational documents in one transparent workspace, FolderOne streamlines supplier compliance and communication at scale.",
    highlights: [
      "Supplier & Company Shared Workspaces",
      "Structured Document Versioning & Tracking",
      "GraphQL API & Next.js Performance",
      "Enterprise Permission & Audit Readiness",
    ],
    links: [
      {
        label: "Visit Website",
        url: "http://app.folderone.it/FolderOne/",
        kind: "web",
      },
    ],
    techStack: [TECH.nodejs, TECH.nextjs, TECH.graphql, TECH.postgres],
    screenshots: [
      {
        label: "FolderOne Workspace Overview",
        imgSrc: "/assets/images/portfolio/folder-one-web/image1.png",
      },
      {
        label: "Document Repository & Sharing",
        imgSrc: "/assets/images/portfolio/folder-one-web/image2.png",
      },
      {
        label: "Supplier Collaboration Flow",
        imgSrc: "/assets/images/portfolio/folder-one-web/image3.png",
      },
    ],
  },

  pitchlaneWeb: {
    url: "/details/pitchlane-web",
    pageTitle: "Pitchlane Web",
    title: "Pitchlane Web Application",
    subtitle: "Personalized video pitch-making SaaS engineered for Pitchlane.com.",
    projectType: "Web Application",
    layout: "web",
    client: "Pitchlane.com",
    clientUrl: "https://pitchlane.com/",
    heroImage: "/assets/images/portfolio/pitchlane-web/image4.png",
    description:
      "An online video pitch-creation platform designed to transform outreach ideas into compelling visual narratives. Featuring intuitive recording tools, customizable templates, and automated video rendering workflows, Pitchlane empowers sales and marketing teams to elevate presentations and conversions.",
    highlights: [
      "Interactive Video Pitch Studio",
      "Reusable Outreach Templates & Tools",
      "Vue.js & Express Full-Stack Pipeline",
      "High-Conversion Sales Storytelling",
    ],
    links: [
      {
        label: "Visit Website",
        url: "https://pitchlane.com/",
        kind: "web",
      },
    ],
    techStack: [TECH.nodejs, TECH.vuejs, TECH.express, TECH.typescript],
    screenshots: [
      {
        label: "Pitchlane Studio Interface",
        imgSrc: "/assets/images/portfolio/pitchlane-web/image4.png",
      },
      {
        label: "Campaign & Video Builder",
        imgSrc: "/assets/images/portfolio/pitchlane-web/image2.png",
      },
      {
        label: "Presentation & Sharing View",
        imgSrc: "/assets/images/portfolio/pitchlane-web/image3.png",
      },
    ],
  },

  reportOneWeb: {
    url: "/details/report-one-web",
    pageTitle: "Report One Web",
    title: "Report One Web Application",
    subtitle: "Workforce tracking and productivity web suite built for BeamDigital.",
    projectType: "Web Application",
    layout: "web",
    client: "beamdigital",
    clientUrl: "https://www.beamdigital.eu/",
    heroImage: "/assets/images/portfolio/report-one-web/image (1).png",
    description:
      "A comprehensive employee tracking and workforce management web platform built for BeamDigital. ReportOne enables operations teams to monitor field performance, streamline reporting workflows, and boost organizational productivity from a clean web interface.",
    highlights: [
      "Real-Time Workforce Activity Dashboards",
      "Automated Field Reporting Workflows",
      "GraphQL & PostgreSQL Data Layer",
      "Unified Web & Mobile Ecosystem",
    ],
    links: [
      {
        label: "Visit Website",
        url: "http://app.reportone.it",
        kind: "web",
      },
    ],
    techStack: [TECH.nodejs, TECH.reactNative, TECH.graphql, TECH.postgres],
    screenshots: [
      {
        label: "ReportOne Operations Portal",
        imgSrc: "/assets/images/portfolio/report-one-web/image1.jpg",
      },
      {
        label: "Employee Activity Insights",
        imgSrc: "/assets/images/portfolio/report-one-web/image2.png",
      },
      {
        label: "Performance & Task Reporting",
        imgSrc: "/assets/images/portfolio/report-one-web/image3.png",
      },
    ],
  },

  reportOneIOS: {
    url: "/details/report-one-ios",
    pageTitle: "Report One iOS",
    title: "Report One iOS Application",
    subtitle: "iOS workforce tracking mobile app built for BeamDigital.",
    projectType: "Mobile Application (iOS)",
    layout: "mobile",
    client: "beamdigital",
    clientUrl: "https://www.beamdigital.eu/",
    heroImage: "/assets/images/portfolio/report-one-mobile/image1.png",
    description:
      "The iOS companion to the ReportOne workforce platform, designed for field teams and managers to log attendance, track daily tasks, and monitor performance seamlessly on iPhone devices.",
    highlights: [
      "Native-Feel iOS Field Experience",
      "Instant Task & Shift Reporting",
      "GraphQL Real-Time Data Sync",
      "Secure Workforce Authentication",
    ],
    links: [],
    techStack: [TECH.nodejs, TECH.reactNative, TECH.graphql, TECH.postgres],
    screenshots: [
      {
        label: "Secure Login Screen",
        imgSrc: "/assets/images/portfolio/report-one-mobile/image1.png",
      },
      {
        label: "Workforce Overview",
        imgSrc: "/assets/images/portfolio/report-one-mobile/image2.png",
      },
      {
        label: "Daily Activity Log",
        imgSrc: "/assets/images/portfolio/report-one-mobile/image3.png",
      },
      {
        label: "Task & Report Submission",
        imgSrc: "/assets/images/portfolio/report-one-mobile/image4.png",
      },
    ],
  },

  reportOneAndroid: {
    url: "/details/report-one-android",
    pageTitle: "Report One Android",
    title: "Report One Android Application",
    subtitle: "Android workforce tracking mobile app built for BeamDigital.",
    projectType: "Mobile Application (Android)",
    layout: "mobile",
    client: "beamdigital",
    clientUrl: "https://www.beamdigital.eu/",
    heroImage: "/assets/images/portfolio/report-one-mobile/image3.png",
    description:
      "The Android companion to the ReportOne workforce management suite, empowering distributed teams to record field updates, track productivity, and stay synchronized with headquarters in real time.",
    highlights: [
      "Optimized Android Field UI",
      "Live Performance & Task Sync",
      "GraphQL & PostgreSQL Integration",
      "Streamlined Daily Reporting",
    ],
    links: [],
    techStack: [TECH.nodejs, TECH.reactNative, TECH.graphql, TECH.postgres],
    screenshots: [
      {
        label: "Employee Sign-In",
        imgSrc: "/assets/images/portfolio/report-one-mobile/image1.png",
      },
      {
        label: "Field Operations Dashboard",
        imgSrc: "/assets/images/portfolio/report-one-mobile/image2.png",
      },
      {
        label: "Shift & Task Tracking",
        imgSrc: "/assets/images/portfolio/report-one-mobile/image3.png",
      },
      {
        label: "Performance Summary",
        imgSrc: "/assets/images/portfolio/report-one-mobile/image4.png",
      },
    ],
  },
};
