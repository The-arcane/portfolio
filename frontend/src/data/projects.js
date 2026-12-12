export const PROJECTS = [
  {
    id: "P.01",
    slug: "prestige-school-mobile",
    title: "Prestige Junior School Management App",
    period: "JAN 2026 — PRESENT",
    status: "IN PRODUCTION · SCHOOL CONNECT",
    role: "Lead Full-Stack & Mobile Engineer",
    impact: "100+ Daily Users · 6 Portals · Multi-School Ready",
    category: "EducationApplication",
    image: "/assets/prestige.png",
    summary:
      "Production Google Play school management app for Prestige Junior School — built as the reusable School Connect platform with six role-based portals used daily by 100+ users.",
    description:
      "Built and shipped an end-to-end school management platform first deployed for Prestige Junior School and packaged as School Connect — a reusable multi-client school management portal adaptable for different schools and institutions — pairing a Google Play mobile app with a web dashboard across six role-based portals: admin, teachers, staff, parents, security and super admin.\n\nCovers day-to-day school operations end to end: daily attendance, exam marks with grade calculation, fee structures and PDF receipts, staff payroll with allowances and deductions, leave requests with approval flows, and live camera QR check-in at the security desk.",
    problem:
      "Schools commonly run on fragmented paper registers, spreadsheets, and WhatsApp groups — making it slow for parents to track attendance or pending fees, tedious for teachers to compile marks, and impossible for leadership to monitor real-time gate entry/exit or payroll approvals. Moreover, most custom school builds aren't architected cleanly enough to onboard new schools without rewriting core modules.",
    architecture: [
      {
        layer: "Reusable Mobile Client",
        detail:
          "React Native + Expo + TypeScript app shipped to Google Play with modular configuration and tailored navigation for all six roles, designed for white-label rollout across multiple schools.",
      },
      {
        layer: "API & Auth Layer",
        detail:
          "Node.js + Express.js protected REST APIs enforcing strict role-based access control (RBAC) with persistent sessions so every portal only reaches records its role owns.",
      },
      {
        layer: "Data & Documents",
        detail:
          "PostgreSQL relational schema modeling classes, attendance logs, exam grades, fee structures, payroll allowances/deductions, leave workflows, and on-device PDF receipt generation.",
      },
      {
        layer: "Live Security Desk",
        detail:
          "Device-camera QR scanner that stamps student and staff entry/exit times, flags late arrivals automatically, and streams real-time status to the admin dashboard.",
      },
    ],
    decisions: [
      {
        title: "Reusable Multi-Client School Architecture",
        detail:
          "Designed core school workflows (attendance, fees, exams, payroll, QR security, RBAC) as configurable, reusable modules so new schools and clients can be onboarded without rebuilding from scratch.",
      },
      {
        title: "Strict Portal Isolation via RBAC",
        detail:
          "Every API endpoint validates role ownership server-side — teachers can only mark attendance and enter exam marks for their assigned classes, and parents can only view their own child's records.",
      },
      {
        title: "Camera-First Security Check-In & Bulk Onboarding",
        detail:
          "Built fast single-scan QR gate check-in with automatic late-arrival flags, paired with spreadsheet-style bulk student uploads so school staff can validate and import entire classes cleanly.",
      },
    ],
    highlights: [
      "Six dedicated role-based portals (admin, teachers, staff, parents, security, super admin) used daily by 100+ users at Prestige Junior School",
      "Architected as a reusable, client-ready school management platform adaptable for different schools and institutions",
      "End-to-end operations: daily attendance, exam marks with automatic grade calculation, fee structures with downloadable PDF receipts, staff payroll with allowances/deductions, and leave approval flows",
      "Live QR check-in at the security desk scanning staff and students via device camera with timestamped entry/exit logs and real-time late-arrival alerts for admin",
      "Protected Express APIs with persistent sessions, server-enforced RBAC, and bulk student uploads with spreadsheet-style review",
    ],
    outcome:
      "Shipped to Google Play and adopted as the daily operational backbone for 100+ users at Prestige Junior School — and now ready as a reusable SaaS/white-label product for other schools.",
    tags: ["REACT NATIVE", "EXPO", "TYPESCRIPT", "NODE.JS", "EXPRESS.JS", "POSTGRESQL"],
    links: {
      github: {
        enabled: true,
        url: "https://github.com/The-arcane/school-management-react-native",
      },
      demo: {
        enabled: true,
        url: "https://schoolconnect.raunaq.dev",
        label: "SCHOOL CONNECT",
      },
    },
  },
  {
    id: "P.02",
    slug: "slotic",
    title: "Slotic — AI Clinic Automation",
    period: "AUG — SEP 2026 · CLIENT",
    status: "IN PRODUCTION · 2 CLINICS",
    role: "Backend & AI Workflow Engineer",
    impact: "2 Live Clinics · ~1s Chat / 3–4s Live Lookup",
    category: "HealthApplication",
    image: "/assets/slotic.png",
    summary:
      "Django, Docker/Nginx & n8n AI WhatsApp receptionist running for 2 clinics using Gemini and lightweight Mistral models — ~1s chat replies and 3–4s live slot lookups in EN/HI/Hinglish.",
    description:
      "Engineered the Django REST backend, Docker/Nginx deployment, and n8n orchestration behind an AI receptionist actively running for two clinics — handling appointment booking, rescheduling and cancellation in English, Hindi and Hinglish against live slots and OPD queues.\n\nPowered by Gemini and lightweight Mistral models for fast, cost-efficient multilingual inference (~1s for normal conversational replies and ~3–4s when querying and filtering live availability). Data is strictly isolated per clinic with clinic-ID and token validation on every request, and the AI assistant never writes to the database directly.",
    problem:
      "Clinic reception desks lose patients and create double-bookings when managing phone calls and WhatsApp messages manually across multiple doctors, changing OPD timings, and multilingual (English, Hindi, Hinglish) patient queries.",
    architecture: [
      {
        layer: "Django REST Backend",
        detail:
          "Python + Django REST APIs serving live doctor availability, OPD queue states, and validated endpoints for booking, rescheduling, and cancellation.",
      },
      {
        layer: "Multi-Tenant Data & Cache",
        detail:
          "PostgreSQL per-clinic relational modeling paired with Redis for fast state/session handling — every request enforces clinic-ID and token validation.",
      },
      {
        layer: "LLM & n8n Orchestration",
        detail:
          "Large branching n8n workflow backed by Gemini and lightweight Mistral models: ~1s latency for normal conversation and ~3–4s when invoking live Django slot/queue lookups and tailoring responses.",
      },
      {
        layer: "Docker, Nginx & WhatsApp API",
        detail:
          "Containerized with Docker behind an Nginx reverse proxy, wired to WhatsApp Business API so every message and reply is logged against the exact clinic and patient.",
      },
    ],
    decisions: [
      {
        title: "Zero Direct LLM Database Writes",
        detail:
          "The AI assistant never touches the database directly. Every booking, reschedule, or cancellation passes through validated Django REST endpoints, eliminating hallucinated slots or schema corruption.",
      },
      {
        title: "Gemini + Lightweight Mistral for Speed & Cost",
        detail:
          "Configured the pipeline to work cleanly across Gemini and lightweight Mistral models, keeping everyday chat replies around ~1s and complex live slot/OPD lookups around ~3–4s.",
      },
      {
        title: "Strict Multi-Clinic Tenant Isolation",
        detail:
          "Every API call requires clinic-ID and token verification so one clinic's doctors, timings, and patient appointments can never leak into another clinic's context.",
      },
    ],
    highlights: [
      "Built Django REST APIs for appointment booking, rescheduling and cancellation in English, Hindi and Hinglish reading live slots and OPD queues",
      "Compatible with Gemini and lightweight Mistral models — ~1s normal chat latency and ~3–4s for live filtering, slot fetching and tailored responses",
      "Modeled multi-tenant clinic data with clinic-ID and token validation on every request, containerized with Docker and served via Nginx",
      "Engineered a branching n8n workflow wired to WhatsApp Business API logging every message per clinic and patient with zero direct LLM database writes",
    ],
    outcome:
      "Running in production across 2 clinics on Docker + Nginx, automating 24/7 multilingual appointment operations with ~1s conversational responsiveness and conflict-free OPD schedules.",
    tags: ["PYTHON", "DJANGO", "POSTGRESQL", "REDIS", "GEMINI / MISTRAL", "DOCKER · NGINX", "N8N", "WHATSAPP API"],
    links: {
      github: { enabled: false, url: "" },
      demo: { enabled: false, url: "" },
    },
  },
  {
    id: "P.03",
    slug: "artbling",
    title: "Artbling — AI Sales Assistant & CRM",
    period: "AUG — SEP 2026 · CLIENT",
    status: "DEPLOYED · ~160 CUSTOMERS",
    role: "AI Automation & Full-Stack Engineer",
    impact: "~160 Customers · ~1s Chat / 3–4s Product Search",
    category: "BusinessApplication",
    image: "/assets/artbling.png",
    summary:
      "Deployed WhatsApp AI sales assistant serving ~160 customers with live Shopify product filtering (~3–4s), ~1s chat replies, conversational memory and a central CRM portal.",
    description:
      "Built and deployed an AI-powered WhatsApp sales assistant for Artbling serving approximately 160 customers — supporting product discovery, lead capture and order flows in English, Hindi and Hinglish.\n\nDelivers ~1s responses for normal customer chatting and ~3–4s when finding, filtering, fetching live Shopify product/stock data and recommending items tailored to the customer's needs. Persistent chat memory is keyed strictly by WhatsApp number, extracted catalog documents are injected separately as LLM context, and all writes are restricted to predefined workflows.",
    problem:
      "Customers inquiring on WhatsApp expected instant product recommendations, real-time stock checks, and order updates in natural English, Hindi, or Hinglish — which manual sales staff couldn't sustain without losing leads or giving outdated stock info.",
    architecture: [
      {
        layer: "WhatsApp Conversational Layer",
        detail:
          "WhatsApp Business API connected to n8n workflows backed by Gemini / lightweight Mistral models, deployed via Docker + Nginx.",
      },
      {
        layer: "Memory & Context Separation",
        detail:
          "Persistent conversation memory keyed strictly by WhatsApp number, paired with extracted catalog/policy document content supplied separately as LLM context.",
      },
      {
        layer: "Live Shopify Product & Order Lookup",
        detail:
          "Real-time Shopify API search, filtering, and stock/order retrieval completing end-to-end tailored product responses in ~3–4s (vs ~1s for normal chat).",
      },
      {
        layer: "CRM Portal",
        detail:
          "Custom web CRM portal giving the Artbling team full visibility into customer chat histories, leads, and campaign management.",
      },
    ],
    decisions: [
      {
        title: "WhatsApp-Number Keyed Memory",
        detail:
          "Keying persistent chat memory exclusively by WhatsApp number keeps returning-customer context seamless across days without requiring extra login steps.",
      },
      {
        title: "Separated Live Data vs. Document Context",
        detail:
          "Live Shopify product, stock, and order API data is filtered and fetched fresh on demand (~3–4s end-to-end) while extracted document content is supplied separately as LLM context, preventing stale pricing or inventory hallucinations.",
      },
      {
        title: "Predefined Write-Only Workflows",
        detail:
          "All lead and order writes are restricted to deterministic, predefined workflows so the LLM can guide sales naturally without ever making unvalidated mutations.",
      },
    ],
    highlights: [
      "Deployed a multilingual WhatsApp AI sales assistant serving ~160 customers across product discovery, leads and orders in English, Hindi and Hinglish",
      "~1s response time for normal chatting and ~3–4s when finding, filtering, fetching live Shopify products and responding to customer requirements",
      "Keyed persistent conversational memory strictly by WhatsApp number while supplying extracted document content separately as LLM context",
      "Restricted all writes to predefined workflows and built a CRM portal for chat review and outbound campaigns",
    ],
    outcome:
      "Served ~160 customers in production, turning WhatsApp into an always-on Shopify-connected storefront with sub-4-second live catalog recommendations and a central CRM.",
    tags: ["N8N", "WHATSAPP API", "SHOPIFY API", "GEMINI / MISTRAL", "DOCKER · NGINX", "CRM"],
    links: {
      github: { enabled: false, url: "" },
      demo: { enabled: false, url: "" },
    },
  },
  {
    id: "P.04",
    slug: "qrblaze-certifrenzy",
    title: "QRBlaze & CertiFrenzy",
    period: "JAN — MAR 2026",
    status: "LIVE · ~1,000 ATTENDEES",
    role: "Creator & Full-Stack Engineer",
    impact: "~1,000 Attendees · End-to-End Automation",
    category: "WebApplication",
    image: "/assets/event.png",
    summary:
      "Event registration, QR attendance and certificate automation platform serving ~1,000 attendees with QR authenticity verification.",
    description:
      "Built a connected two-part automation suite for college and community events: QRBlaze handles participant registration, QR passes, automated emails and role-based check-ins, while CertiFrenzy automates certificate generation directly from verified attendance.\n\nSupported approximately 1,000 attendees across events with QR authenticity checks and automated GitHub-to-Vercel deployments.",
    problem:
      "Running large college tech events meant hours of manual Google Sheet sorting, slow gate check-ins, duplicate entries, and days spent manually designing, emailing, and verifying participation certificates.",
    architecture: [
      {
        layer: "QRBlaze (Event Ops)",
        detail:
          "Next.js + React + TypeScript + Node.js platform for event registration, unique QR pass generation, automated participant emails, and role-based coordinator check-in.",
      },
      {
        layer: "CertiFrenzy (Certificate Engine)",
        detail:
          "Connected certificate generation app consuming verified attendance records to issue personalized certificates embedded with verifiable QR authenticity checks.",
      },
      {
        layer: "CI/CD & Hosting",
        detail:
          "Automated GitHub-to-Vercel deployment pipelines for both applications ensuring zero-downtime updates during live events.",
      },
    ],
    decisions: [
      {
        title: "Attendance-Gated Certificate Issuance",
        detail:
          "Only participants with verified QR check-ins from QRBlaze flow into CertiFrenzy, eliminating fake certificate claims and manual cross-checking.",
      },
      {
        title: "QR Authenticity Verification",
        detail:
          "Embedded verifiable QR codes on generated certificates so recruiters or organizers can confirm authenticity instantly.",
      },
      {
        title: "Role-Based Coordinator Access",
        detail:
          "Separated admin controls from volunteer scanning views so on-ground coordinators can check in hundreds of attendees quickly without exposing administrative settings.",
      },
    ],
    highlights: [
      "Supported registration and attendance for approximately 1,000 attendees across events via QR passes, automated emails and role-based access",
      "Automated certificate generation directly from verified attendance records with built-in QR authenticity checks",
      "Configured GitHub-to-Vercel CI/CD deployments for both live web platforms",
    ],
    outcome:
      "Powered ~1,000 attendees across live events, cutting registration-to-certificate turnaround from days of manual work to an automated pipeline — and serving as the architectural foundation for CampusOS.",
    tags: ["NEXT.JS", "REACT", "TYPESCRIPT", "NODE.JS", "VERCEL CI/CD"],
    links: {
      github: { enabled: false, url: "" },
      demo: { enabled: true, url: "https://qrblaze.vercel.app", label: "QRBLAZE LIVE" },
      secondaryDemo: {
        enabled: true,
        url: "https://certifrenzy.vercel.app",
        label: "CERTIFRENZY LIVE",
      },
    },
  },
  {
    id: "P.05",
    slug: "prestige-school-web",
    title: "Prestige Junior School: Web Platform",
    period: "JAN 2026 — PRESENT",
    status: "IN PRODUCTION · SCHOOL CONNECT WEB",
    role: "Lead Full-Stack Engineer",
    impact: "6 Role Portals · Bulk Ops & Live Desk",
    category: "EducationApplication",
    image: "/assets/prestige_web.png",
    summary:
      "Reusable School Connect desktop web dashboard companion for Prestige Junior School powering six role-based portals, bulk student uploads and real-time QR monitoring.",
    description:
      "The browser-based administrative companion to the Prestige Junior School Management App, architected to be reusable for multiple schools and built for administrators, teachers, staff, parents, security and super admins.\n\nBrings spreadsheet-style bulk student uploads, fee structures, payroll management, exam mark sheets and real-time security desk check-in visibility into a fast desktop workflow backed by role-protected APIs.",
    problem:
      "While parents, teachers, and gate security needed mobile speed, school administrators and office staff needed a wide-screen desktop workspace for bulk student imports, fee structures, payroll calculations, and real-time oversight.",
    architecture: [
      {
        layer: "Web Dashboard",
        detail:
          "React + TypeScript desktop-first interface sharing the same six-role mental model as the mobile app, optimized for high-density tables and multi-school administrative workflows.",
      },
      {
        layer: "Shared Backend & RBAC",
        detail:
          "Connected to the same Node.js + Express.js + PostgreSQL backend with persistent sessions and role-scoped API access.",
      },
      {
        layer: "Bulk Data & Live Feeds",
        detail:
          "Spreadsheet-style preview/validation grid for bulk student imports alongside real-time security desk check-in and late-arrival visibility.",
      },
    ],
    decisions: [
      {
        title: "Single Source of Truth with Mobile App",
        detail:
          "Both web and mobile talk to the exact same protected Express + PostgreSQL APIs, ensuring attendance, marks, fees, and security scans stay instantly consistent across devices.",
      },
      {
        title: "Review-Before-Commit Bulk Uploads",
        detail:
          "Built a spreadsheet-style review stage before committing bulk student uploads so formatting errors are caught visually before touching production records.",
      },
    ],
    highlights: [
      "Desktop web companion to the Google Play app with six role-based portals and persistent sessions",
      "Bulk student uploads with spreadsheet-style review and validation before import",
      "Real-time visibility into security desk QR check-ins, late arrivals, fee structures, PDF receipts and staff payroll",
    ],
    outcome:
      "Used alongside the mobile app by school administration and staff daily, eliminating spreadsheet sprawl and ready for deployment across new school clients.",
    tags: ["REACT", "TYPESCRIPT", "NODE.JS", "EXPRESS.JS", "POSTGRESQL"],
    links: {
      github: { enabled: false, url: "" },
      demo: {
        enabled: true,
        url: "https://schoolconnect.raunaq.dev",
        label: "SCHOOL CONNECT",
      },
    },
  },
  {
    id: "P.06",
    slug: "success-arrow-tracker",
    title: "Success Arrow Tracker",
    period: "OCT 2025",
    status: "SHIPPED · 150+ SKUs · MULTI-DISTRIBUTOR",
    role: "Full-Stack Engineer",
    impact: "150+ SKUs · 150m Outlet Geofence · Visit Logs",
    category: "BusinessApplication",
    image: "/assets/success.png",
    summary:
      "Multi-distributor sales & distribution platform managing 150+ SKUs with 150m per-shop geofenced field ordering, visit tracking logs, inventory and invoicing.",
    description:
      "Built for a multi-distributor sales and distribution network managing 150+ SKUs across retail outlets — unifying inventory, stock movement, retailer order capture, field visit tracking, and invoicing.\n\nEach retail shop is wrapped in a 150-metre geofence via Google Maps API: a distributor's salesperson can only place an order when physically within 150m of that retailer, preventing remote/fake order logging while maintaining a complete audit trail of every shop visited.",
    problem:
      "Distributors faced a major field-operations blind spot: salespeople could log retailer orders remotely over phone without physically visiting outlets, leaving management with no reliable proof of shop visits and fragmented visibility across 150+ SKUs and multiple distributors.",
    architecture: [
      {
        layer: "Full-Stack Web App",
        detail:
          "Next.js + Node.js application providing dedicated role-based workflows for manufacturers, multiple distributors, field salespeople, and invoicing teams.",
      },
      {
        layer: "150m Per-Shop Geofencing",
        detail:
          "Google Maps API geofencing configured around every individual retail shop (150-metre radius) — order placement is unlocked only when the salesperson's live coordinates fall inside the shop's geofence.",
      },
      {
        layer: "Visit Tracking & Audit Logs",
        detail:
          "PostgreSQL-backed location and visit log ledger recording every route, nearby shop check-in, and verified retailer visit with real-time data updates.",
      },
      {
        layer: "150+ SKU Inventory & Invoicing",
        detail:
          "Real-time stock movement, distributor inventory allocation, order capture, and invoicing across 150+ SKUs.",
      },
    ],
    decisions: [
      {
        title: "Strict 150-Metre Geofence Around Every Retailer",
        detail:
          "Enforced a 150m physical proximity boundary around each shop before a salesperson can submit an order, directly solving the problem of skipped retailer visits.",
      },
      {
        title: "Continuous Field Visit Audit Trail",
        detail:
          "Logged every shop visit and proximity event automatically so distributors can verify exactly which outlets a salesperson visited and when.",
      },
      {
        title: "Unified Stock-to-Invoice Pipeline",
        detail:
          "Connected 150+ SKU inventory levels, stock movements, verified field orders, and invoicing in one role-based system with real-time updates.",
      },
    ],
    highlights: [
      "Managed 150+ SKUs across multiple distributors with role-based inventory, stock movement, order capture and invoicing workflows",
      "Built a 150-metre Google Maps API geofence around every retail outlet — salespeople can only place orders when physically within 150m of the shop",
      "Eliminated skipped retailer visits by maintaining complete field visit logs tracking where salespeople travel and which shops they visit",
      "Delivered real-time data updates across distributor, field executive and retailer operations",
    ],
    outcome:
      "Gave distributors verifiable proof of on-ground field visits across 150+ SKUs, eliminating remote order workarounds and unifying stock movement through invoicing.",
    tags: ["NEXT.JS", "NODE.JS", "POSTGRESQL", "GOOGLE MAPS API", "150M GEOFENCING"],
    links: {
      github: { enabled: false, url: "" },
      demo: { enabled: false, url: "" },
    },
  },
  {
    id: "P.07",
    slug: "uhi-care",
    title: "UHI Care",
    period: "OCT 2024 — FEB 2025",
    status: "TOP 20 HACKARENA · TOP 25 HACKT",
    role: "Full-Stack Developer",
    impact: "Top 20/1,500+ (IIIT-D) · Top 25/300+ (Master's Union)",
    category: "HealthApplication",
    image: "/assets/main.png",
    summary:
      "Award-winning open healthcare platform (Top 20 of 1,500+ at HackArena IIIT Delhi; Top 25 of 300+ at Hackt Master's Union) with WebRTC video consultations, AI scheduling and PostgreSQL.",
    description:
      "An open healthcare platform built for and recognized at two major hackathons — placing Top 20 out of 1,500+ teams at HackArena (IIIT Delhi) and Top 25 out of 300+ teams at Hackt (Master's Union).\n\nCombines in-browser WebRTC video consultations, AI-assisted appointment scheduling, automated patient notifications, PostgreSQL data persistence, digital prescription generation, and an extensible payment integration provision.",
    problem:
      "Patients and independent doctors often juggle separate apps for booking, video calls, billing, and handwritten prescriptions — creating friction and missed follow-ups.",
    architecture: [
      {
        layer: "Frontend & Real-Time Media",
        detail:
          "React web application integrating peer-to-peer WebRTC video consultations directly inside the browser without external meeting links.",
      },
      {
        layer: "Node.js & PostgreSQL Backend",
        detail:
          "Node.js API layer backed by PostgreSQL handling user authentication, AI-assisted appointment scheduling, automated notifications, and digital prescription generation.",
      },
      {
        layer: "Payment Provision Layer",
        detail:
          "Designed a clean payment workflow provision in the booking lifecycle so any production payment gateway can be plugged in seamlessly.",
      },
    ],
    decisions: [
      {
        title: "In-Browser WebRTC Consultations",
        detail:
          "Embedded WebRTC directly into the consultation flow so patients and doctors never have to switch to third-party video tools.",
      },
      {
        title: "Extensible Payment Provision",
        detail:
          "Built the consultation and booking state machine with a dedicated payment provision hook — keeping the hackathon demo frictionless while making gateway integration drop-in ready.",
      },
    ],
    highlights: [
      "Recognized in Top 20 of 1,500+ teams at HackArena (IIIT Delhi) and Top 25 of 300+ teams at Hackt (Master's Union)",
      "Developed real-time in-browser WebRTC video consultations between patients and doctors",
      "Built AI-assisted appointment scheduling, automated notifications and digital prescription generation backed by PostgreSQL",
      "Architected secure authentication and a clean payment gateway provision within the booking workflow",
    ],
    outcome:
      "Earned Top 20 (of 1,500+ teams) at HackArena IIIT Delhi and Top 25 (of 300+ teams) at Hackt Master's Union, with a live public demo and open-source repository.",
    tags: ["REACT", "NODE.JS", "POSTGRESQL", "WEBRTC", "AI SCHEDULING"],
    links: {
      github: { enabled: true, url: "https://github.com/The-arcane/UHI-MAIN" },
      demo: { enabled: true, url: "https://uhi-main.netlify.app/" },
    },
  },
  {
    id: "P.08",
    slug: "medibot",
    title: "MediBot — AI Wellness Assistant",
    period: "MAY 2025 — PRESENT",
    status: "LIVE DEMO · APPLIED AI",
    role: "Full-Stack & AI Developer",
    impact: "Hindi / Hinglish Wellness + RAG + Reminders",
    category: "HealthApplication",
    image: "/assets/med.png",
    summary:
      "Gemini-powered wellness assistant using retrieved context and few-shot examples for Hindi/Hinglish wellness, Ayurveda and fitness guidance.",
    description:
      "A conversational AI wellness assistant built on the Gemini API using retrieved context and few-shot prompting to deliver natural Hindi and Hinglish guidance across wellness, Ayurveda and fitness.\n\nIncludes integrated appointment booking and automated medication reminders.",
    problem:
      "Generic English-only health chatbots feel unnatural to Indian users who ask about daily wellness, Ayurveda, and fitness in Hindi or Hinglish, and rarely connect advice to actionable booking or reminders.",
    architecture: [
      {
        layer: "Conversational UI",
        detail:
          "React frontend designed for fast, accessible Hindi/Hinglish wellness conversations alongside appointment booking and medication reminder controls.",
      },
      {
        layer: "Gemini API + Context Pipeline",
        detail:
          "Node.js backend combining Google Gemini API with retrieved domain context and curated few-shot examples to keep tone, language, and wellness guidance consistent.",
      },
    ],
    decisions: [
      {
        title: "Retrieved Context + Few-Shot Prompting",
        detail:
          "Combined domain context retrieval with few-shot Hindi/Hinglish examples so responses stay culturally natural, grounded, and structured across Ayurveda and fitness topics.",
      },
      {
        title: "Actionable Health Workflows",
        detail:
          "Paired conversational guidance directly with appointment booking and medication reminders so users can act on advice in the same interface.",
      },
    ],
    highlights: [
      "Used Gemini API with retrieved context and few-shot examples for natural Hindi/Hinglish wellness guidance",
      "Covered Ayurveda, fitness routines and personalized everyday health recommendations",
      "Integrated appointment booking and medication reminders in one accessible web app",
    ],
    outcome:
      "Live public demo showcasing practical multilingual Applied AI for everyday wellness and healthcare support.",
    tags: ["REACT", "NODE.JS", "GEMINI API", "FEW-SHOT", "RAG"],
    links: {
      github: { enabled: true, url: "https://github.com/The-arcane/uhi-superbot" },
      demo: { enabled: true, url: "https://healthbot-uhi.netlify.app/" },
    },
  },
  {
    id: "P.09",
    slug: "campusos",
    title: "CampusOS — College & Society OS",
    period: "IN PROGRESS",
    status: "IN ACTIVE DEVELOPMENT",
    role: "Architect & Full-Stack Builder",
    impact: "Unified Society, Event & Faculty Platform",
    category: "EducationApplication",
    image: "/assets/campusos.svg",
    summary:
      "Unified college and technical society management platform for event operations, member tracking, digital IDs and faculty portals.",
    description:
      "Currently developing CampusOS — a unified operating system for college societies and departments covering event operations, member tracking, digital IDs and faculty portals.\n\nBuilds directly on the production foundation of QRBlaze and CertiFrenzy, with text-embedding AI retrieval and n8n workflow automation planned next.",
    problem:
      "Leading a 50+ member technical society (QuantaLoop) and incubation cell (Nexel) revealed how scattered campus tooling is — events, member rosters, digital IDs, attendance, and faculty approvals all live in disconnected tools.",
    architecture: [
      {
        layer: "Core Platform (Next.js + Node.js)",
        detail:
          "Unified web platform consolidating event operations, member tracking, digital student IDs, and dedicated faculty portals.",
      },
      {
        layer: "Event & Certificate Backbone",
        detail:
          "Built directly on the proven QRBlaze and CertiFrenzy workflows for QR passes, attendance verification, and certificate issuance.",
      },
      {
        layer: "Planned AI & Automation Layer",
        detail:
          "Text-embedding retrieval over campus/society docs and n8n automation pipelines for announcements, onboarding, and approvals.",
      },
    ],
    decisions: [
      {
        title: "Evolving Proven Production Tools",
        detail:
          "Rather than starting from zero, CampusOS builds directly on the battle-tested QRBlaze and CertiFrenzy architecture already validated with ~1,000 attendees.",
      },
      {
        title: "Modular AI-Ready Foundation",
        detail:
          "Structured core entities (members, events, IDs, faculty approvals) cleanly upfront so planned text-embedding retrieval and n8n automations plug in cleanly.",
      },
    ],
    highlights: [
      "Developing unified event operations, member tracking, digital IDs and faculty portals",
      "Building directly on the production foundation of QRBlaze and CertiFrenzy",
      "Planned text-embedding AI retrieval and n8n workflow automation pipelines",
    ],
    outcome:
      "Actively under development to unify college society operations and scale campus tech communities cleanly.",
    tags: ["NEXT.JS", "NODE.JS", "N8N", "TEXT EMBEDDINGS", "AI AUTOMATION"],
    links: {
      github: { enabled: false, url: "" },
      demo: { enabled: false, url: "" },
    },
  },
];

export const getProject = (slug) => PROJECTS.find((project) => project.slug === slug);
