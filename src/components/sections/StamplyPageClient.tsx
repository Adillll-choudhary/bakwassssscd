"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Download,
  LayoutGrid,
  Lock,
  Mail,
  MessageCircle,
  Palette,
  Play,
  QrCode,
  Search,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";

const WHATSAPP_QUOTE_URL =
  "https://wa.me/919310024091?text=Hi%20Coldune%20Studio%2C%20I'd%20like%20a%20custom%20quote%20for%20Stamply%20for%20our%20cafe.";

const WHATSAPP_SETUP_URL =
  "https://wa.me/919310024091?text=Hi%20Coldune%20Studio%2C%20we'd%20like%20to%20set%20up%20Stamply%20for%20our%20cafe.";

const LIVE_DEMO_URL = "https://stamplybycoldune.netlify.app/";

type FilterKey = "All" | "Cinnacin" | "BREW" | "Verdant" | "Bakery" | "Coffee";

const FILTER_OPTIONS: FilterKey[] = [
  "All",
  "Cinnacin",
  "BREW",
  "Verdant",
  "Bakery",
  "Coffee",
];

interface CafeTheme {
  slug: string;
  name: string;
  neighborhood: string;
  brandColor: string;
  gradient: string;
  heroImage: string;
  totalCustomers: number;
  returnRatePct: number;
  upcomingBirthdays: number;
  winbackDue: number;
  welcomeDiscount: number;
  birthdayDiscount: number;
  winbackDays: number;
  recentAutomations: Array<{
    name: string;
    campaign: string;
    status: string;
    time: string;
  }>;
}

const CAFES: CafeTheme[] = [
  {
    slug: "cinnacin",
    name: "Cinnacin",
    neighborhood: "Indiranagar, Bengaluru",
    brandColor: "#2F6BFF",
    gradient: "linear-gradient(155deg, #1E40AF 0%, #2F6BFF 50%, #7CC4FF 100%)",
    heroImage: "/stamply/cinnacin-pastry.jpg",
    totalCustomers: 1284,
    returnRatePct: 68,
    upcomingBirthdays: 27,
    winbackDue: 84,
    welcomeDiscount: 15,
    birthdayDiscount: 25,
    winbackDays: 30,
    recentAutomations: [
      { name: "Ananya Sharma", campaign: "Birthday 25%", status: "Read", time: "9:02 AM" },
      { name: "Rohan Mehta", campaign: "30d Win-Back", status: "Delivered", time: "9:01 AM" },
      { name: "Priya Nair", campaign: "Welcome 15%", status: "Redeemed", time: "Yesterday" },
    ],
  },
  {
    slug: "brew",
    name: "BREW",
    neighborhood: "Sector 18, Noida",
    brandColor: "#D92D20",
    gradient: "linear-gradient(155deg, #B42318 0%, #D92D20 48%, #FB7185 100%)",
    heroImage: "/stamply/brew-cup.jpg",
    totalCustomers: 946,
    returnRatePct: 62,
    upcomingBirthdays: 19,
    winbackDue: 63,
    welcomeDiscount: 10,
    birthdayDiscount: 20,
    winbackDays: 30,
    recentAutomations: [
      { name: "Siddharth Iyer", campaign: "Birthday 20%", status: "Read", time: "9:04 AM" },
      { name: "Nisha Hegde", campaign: "30d Win-Back", status: "Delivered", time: "9:02 AM" },
      { name: "Aarav Menon", campaign: "Welcome 10%", status: "Redeemed", time: "Yesterday" },
    ],
  },
  {
    slug: "verdant",
    name: "Verdant",
    neighborhood: "Bandra West, Mumbai",
    brandColor: "#0F766E",
    gradient: "linear-gradient(155deg, #065F46 0%, #0F766E 48%, #34D399 100%)",
    heroImage: "/stamply/verdant-drinks.jpg",
    totalCustomers: 1512,
    returnRatePct: 74,
    upcomingBirthdays: 34,
    winbackDue: 71,
    welcomeDiscount: 15,
    birthdayDiscount: 30,
    winbackDays: 30,
    recentAutomations: [
      { name: "Tara Malhotra", campaign: "Birthday 30%", status: "Read", time: "9:05 AM" },
      { name: "Devansh Bhatia", campaign: "30d Win-Back", status: "Delivered", time: "9:01 AM" },
      { name: "Sana Qureshi", campaign: "Welcome 15%", status: "Redeemed", time: "Yesterday" },
    ],
  },
];

const CATALOG_ITEMS = [
  {
    id: "cinnacin-laminaire",
    slug: "cinnacin",
    cafeName: "Cinnacin",
    title: "Cinnacin Laminaire",
    perk: "15% off today · 25% birthday",
    categories: ["All", "Cinnacin", "Bakery"] as FilterKey[],
    img: "/stamply/cinnacin-pastry.jpg",
    tintBg: "linear-gradient(160deg, #DCE8FF 0%, #EEF4FF 100%)",
  },
  {
    id: "cinnacin-knot",
    slug: "cinnacin",
    cafeName: "Cinnacin",
    title: "Cinnacin Knot Bliss",
    perk: "20% comeback · 30d WhatsApp",
    categories: ["All", "Cinnacin", "Bakery"] as FilterKey[],
    img: "/stamply/cinnacin-knot.jpg",
    tintBg: "linear-gradient(160deg, #F5EFE6 0%, #FAF7F2 100%)",
  },
  {
    id: "brew-espresso",
    slug: "brew",
    cafeName: "BREW",
    title: "BREW Roasters",
    perk: "10% off today · 20% birthday",
    categories: ["All", "BREW", "Coffee"] as FilterKey[],
    img: "/stamply/brew-cup.jpg",
    tintBg: "linear-gradient(160deg, #FFE4E1 0%, #FFF4F2 100%)",
  },
  {
    id: "verdant-matcha",
    slug: "verdant",
    cafeName: "Verdant",
    title: "Verdant Cold Bar",
    perk: "15% off today · 30% birthday",
    categories: ["All", "Verdant", "Coffee"] as FilterKey[],
    img: "/stamply/verdant-drinks.jpg",
    tintBg: "linear-gradient(160deg, #DCF5EE 0%, #EEFAF6 100%)",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Scan at the table",
    description:
      "Guests scan a branded QR, drop their name, WhatsApp number, and birthday. No app download.",
    icon: QrCode,
    tint: "#DCE8FF",
    accent: "#2F6BFF",
  },
  {
    number: "02",
    title: "Instant locked reward",
    description:
      "A single-use coupon pops up immediately; counter staff verifies and locks it in one tap (zero screenshot reuse).",
    icon: Lock,
    tint: "#FFE8DC",
    accent: "#D92D20",
  },
  {
    number: "03",
    title: "Automated WhatsApp bring-backs",
    description:
      "Birthdays trigger automatic treats; 30-day inactive guests get a polite comeback nudge automatically.",
    icon: MessageCircle,
    tint: "#DCF5EE",
    accent: "#0F766E",
  },
];

const FEATURES = [
  {
    title: "Zero App Downloads",
    description:
      "Mobile-first web check-in opens instantly from any phone camera right at the table.",
    icon: Smartphone,
    tint: "#DCE8FF",
    accent: "#2F6BFF",
  },
  {
    title: "Single-Use Coupon Lock",
    description:
      "Unique barcode coupons verified and locked at the counter in one tap—blocking screenshot reuse.",
    icon: ShieldCheck,
    tint: "#FFE4E1",
    accent: "#D92D20",
  },
  {
    title: "Automated Birthdays & 30d Win-Backs",
    description:
      "Daily WhatsApp Cloud API triggers send deduplicated birthday treats and 30-day comeback nudges.",
    icon: MessageCircle,
    tint: "#DCF5EE",
    accent: "#0F766E",
  },
  {
    title: "Live Owner Analytics",
    description:
      "Track total guests, monthly visits, weekly QR scans, return-rate curves, and top regulars in real time.",
    icon: BarChart3,
    tint: "#FDF0D1",
    accent: "#B45309",
  },
  {
    title: "Guest Directory & CSV Export",
    description:
      "Own your complete customer list with opt-in records, visit counters, birthdays, and one-click CSV export.",
    icon: Download,
    tint: "#FCE6EC",
    accent: "#BE185D",
  },
  {
    title: "Multi-Outlet Theme Switching",
    description:
      "Manage multiple cafes or locations with custom brand palettes, offers, and printable table QR PNGs.",
    icon: Palette,
    tint: "#E8E4FF",
    accent: "#4F46E5",
  },
];

function StamplyLogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="none"
      aria-label="Stamply emblem"
      className="shrink-0"
    >
      <rect x="8" y="8" width="240" height="240" rx="64" fill="#2563EB" />
      <rect
        x="22"
        y="22"
        width="212"
        height="212"
        rx="52"
        stroke="#FAF6EE"
        strokeOpacity={0.24}
        strokeWidth="2.5"
        strokeDasharray="8 7"
      />
      <path
        d="M174 82 C158 64, 132 58, 108 66 C76 76, 58 106, 62 138 C66 172, 95 196, 130 196 C158 196, 181 180, 190 156"
        stroke="#FAF6EE"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M159 102 C148 91, 129 88, 114 95 C97 103, 90 122, 95 140 C100 158, 118 168, 136 164 C150 161, 160 150, 161 137 C162 126, 154 117, 144 117 C134 117, 127 125, 129 134"
        stroke="#F8B84E"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <circle cx="131" cy="133" r="6" fill="#FAF6EE" />
      <path
        d="M196 74 L199 84 L209 87 L199 90 L196 100 L193 90 L183 87 L193 84 Z"
        fill="#F8B84E"
      />
    </svg>
  );
}

export default function StamplyPageClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterKey>("All");
  const [spotlightSlug, setSpotlightSlug] = useState<string>("cinnacin");
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const spotlightCafe =
    CAFES.find((c) => c.slug === spotlightSlug) ?? CAFES[0];

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const catMatch = item.categories.includes(activeFilter);
      const qMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.cafeName.toLowerCase().includes(q) ||
        item.perk.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [activeFilter, searchQuery]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="stamply-mesh-bg stamply-font stamply-cursor-scope min-h-screen w-full text-[#0B0F17] flex flex-col pt-20 md:pt-28 pb-28 sm:pb-24 overflow-x-hidden">
      {/* ─── ZONE 0: PRODUCT BAR (Wordmark + Search Pill + Live App Link) ─── */}
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 pb-3.5 sm:pb-4">
        <div className="flex items-center justify-between gap-2.5 sm:gap-4">
          <div className="stamply-glass-pill rounded-full pl-1.5 sm:pl-2 pr-3 sm:pr-4 py-1.5 inline-flex items-center gap-2 sm:gap-2.5 shrink-0">
            <StamplyLogoMark size={26} />
            <span className="text-[15px] sm:text-[16px] font-bold tracking-[-0.025em] text-[#0B0F17]">
              Stamply
            </span>
            <span className="hidden sm:inline-block w-px h-4 bg-slate-900/12" />
            <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-600">
              by Coldune Studio
            </span>
          </div>

          {/* Center Frosted Search Pill (matches stamplybycoldune.netlify.app) */}
          <div className="hidden md:flex items-center max-w-md w-full stamply-glass-pill rounded-full px-4 py-2 gap-2.5">
            <Search className="w-4 h-4 text-slate-500 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                const el = document.getElementById("passes");
                if (el && e.target.value.trim().length === 1) {
                  el.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
              placeholder="Search cafes, passes, or perks..."
              aria-label="Search loyalty passes"
              className="w-full bg-transparent text-[13.5px] text-[#0B0F17] placeholder:text-slate-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-slate-400 hover:text-[#0B0F17]"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <a
            href={LIVE_DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="stamply-glass-pill rounded-full px-3.5 sm:px-4 py-2 inline-flex items-center gap-1.5 text-[12px] sm:text-[12.5px] font-semibold text-[#0B0F17] hover:bg-white transition-all duration-300 hover:-translate-y-0.5 shrink-0 whitespace-nowrap"
          >
            <span className="sm:hidden">Live Demo</span>
            <span className="hidden sm:inline">Open Live Demo</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#2F6BFF]" />
          </a>
        </div>
      </div>

      {/* ─── ZONE 1: FULL-BLEED COBALT EDITORIAL HERO CARD ─── */}
      <section className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 pb-10 sm:pb-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full min-h-[460px] sm:min-h-[540px] lg:min-h-[620px] xl:min-h-[660px] rounded-[28px] sm:rounded-[32px] lg:rounded-[36px] overflow-hidden shadow-[0_28px_72px_-16px_rgba(15,23,42,0.26)] border border-white/65 flex flex-col justify-between bg-[#1D4ED8]"
        >
          {/* Full-bleed croissant studio visual */}
          <img
            src="/stamply/cinnacin-hero-wide.jpg"
            alt="Cinnacin golden laminated croissant in cobalt studio lighting"
            className="absolute inset-0 w-full h-full object-cover object-right scale-[1.01]"
          />

          {/* Subtle Editorial Scrim */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(11,15,23,0.58) 0%, rgba(11,15,23,0.24) 55%, transparent 80%), linear-gradient(to top, rgba(11,15,23,0.72) 0%, transparent 55%)",
            }}
          />

          {/* Top Pills + Mobile Play Ring */}
          <div className="relative z-10 p-5 sm:p-9 flex items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="stamply-glass-pill rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#0B0F17] whitespace-nowrap">
                COLDUNE STUDIO PRODUCT
              </span>

              <span className="stamply-glass-pill rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-[12px] font-semibold text-[#0B0F17] tabular-nums whitespace-nowrap">
                1,284 regulars · 68%
                <span className="hidden sm:inline"> return rate</span>
              </span>
            </div>

            {/* Compact Play Ring on Mobile Top-Right so it never clips under bottom dock */}
            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              aria-label="Play Stamply launch film"
              className="group relative md:hidden w-12 h-12 flex items-center justify-center shrink-0 focus:outline-none"
            >
              <span className="absolute inset-0 rounded-full border border-white/40 bg-white/15 backdrop-blur-md stamply-animate-pulse-ring" />
              <span className="relative w-10 h-10 rounded-full bg-white/90 backdrop-blur-xl border border-white shadow-lg flex items-center justify-center text-[#0B0F17]">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </span>
            </button>
          </div>

          {/* Bottom Content Overlay + Desktop Interactive Play Ring */}
          <div className="relative z-10 p-5 sm:p-10 md:p-12 pt-16 sm:pt-10 flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
            <div className="max-w-2xl">
              <h1 className="stamply-hero-title font-bold text-white">
                Every scan turns
                <br />
                guests into regulars.
              </h1>
              <p className="mt-3 sm:mt-4 text-[14.5px] sm:text-[18px] text-white/90 font-normal max-w-xl leading-relaxed tracking-[-0.01em]">
                Branded table-QR check-ins, single-use counter redemption, and
                automated WhatsApp retention—built for cafes, bakeries, and
                restaurants.
              </p>

              <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                <a
                  href={WHATSAPP_QUOTE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white text-[#0B0F17] hover:bg-white/92 px-6 py-3.5 text-[13.5px] sm:text-[14px] font-semibold shadow-lg transition-all duration-300 ease-out hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span>Get a Custom Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => scrollToSection("stamply-demo")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/20 backdrop-blur-xl border border-white/35 text-white hover:bg-white/30 px-6 py-3.5 text-[13.5px] sm:text-[14px] font-semibold transition-all duration-300 ease-out hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Watch Demo</span>
                </button>
              </div>
            </div>

            {/* Interactive Glowing Concentric Radial Play Ring (Desktop) */}
            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              aria-label="Play Stamply launch film"
              className="group relative hidden md:flex self-end w-24 h-24 sm:w-28 sm:h-28 items-center justify-center shrink-0 focus:outline-none"
            >
              <span className="absolute inset-0 rounded-full border border-white/35 bg-white/10 backdrop-blur-md stamply-animate-pulse-ring" />
              <span className="absolute inset-2.5 rounded-full border border-white/50 bg-white/15 backdrop-blur-md transition-transform duration-500 group-hover:scale-110" />
              <span className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/90 backdrop-blur-xl border border-white shadow-[0_12px_32px_rgba(11,15,23,0.28)] flex items-center justify-center text-[#0B0F17] transition-transform duration-300 group-hover:scale-105">
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* ─── ZONE 2: LAUNCH CUT VIDEO SHOWCASE ─── */}
      <section
        id="stamply-demo"
        className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 pb-14 scroll-mt-24"
      >
        <div className="stamply-glass-card rounded-[32px] lg:rounded-[36px] p-5 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-slate-600">
                Launch Film
              </p>
              <h2 className="mt-1 text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0B0F17]">
                See Stamply in action.
              </h2>
            </div>
            <span className="stamply-glass-pill rounded-full px-4 py-2 text-[12px] font-semibold text-[#0B0F17] inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#2F6BFF]" />
              100s Full Flow
            </span>
          </div>

          <div className="relative rounded-[24px] lg:rounded-[28px] overflow-hidden border border-white/80 bg-[#0B0F17] shadow-[0_28px_72px_-16px_rgba(15,23,42,0.28)]">
            <div className="aspect-video w-full">
              <video
                src="/videos/stamply-launch.mp4"
                poster="/videos/stamply-poster.jpg"
                controls
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          <p className="mt-5 text-center text-[14px] sm:text-[15px] text-slate-600 font-medium">
            Watch the full guest-to-counter flow in 100 seconds.
          </p>
        </div>
      </section>

      {/* ─── ZONE 3: MULTI-CAFE LOYALTY PASSES GRID (FILTER + SEARCH) ─── */}
      <section
        id="passes"
        className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 pb-14 scroll-mt-24"
      >
        <div className="stamply-glass-card w-full rounded-[32px] lg:rounded-[36px] p-6 sm:p-10 lg:p-12">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-slate-600">
                Multi-Tenant Showcase
              </p>
              <h2 className="mt-1 text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#0B0F17]">
                Loyalty Passes
              </h2>
            </div>
            <span className="w-11 h-11 rounded-full stamply-glass-tile flex items-center justify-center text-[#0B0F17]">
              <LayoutGrid className="w-5 h-5" />
            </span>
          </div>

          {/* Filter Pills (wraps cleanly on phone with zero scrollbar) */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:overflow-x-auto no-scrollbar pb-1 mb-6 sm:mb-7">
            {FILTER_OPTIONS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 sm:px-5 py-2 text-[12.5px] sm:text-[13px] font-semibold whitespace-nowrap transition-all duration-200 ${
                    active
                      ? "bg-[#0B0F17] text-white shadow-sm"
                      : "border border-[#0B0F17]/15 bg-white/55 text-[#0B0F17] hover:bg-white/85"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          {/* 4-Column Studio Product Cards */}
          {filteredItems.length === 0 ? (
            <p className="py-12 text-center text-[15px] text-slate-600">
              No passes match &ldquo;{searchQuery}&rdquo;.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 items-stretch">
              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSpotlightSlug(item.slug);
                    scrollToSection("themes");
                  }}
                  className="group text-left stamply-glass-tile rounded-[24px] sm:rounded-[28px] p-3 sm:p-3.5 flex flex-col h-full transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-white/80 hover:shadow-[0_18px_40px_rgba(15,23,42,0.1)]"
                >
                  <div
                    className="relative w-full aspect-[4/3] sm:aspect-auto sm:h-60 xl:h-68 rounded-[18px] sm:rounded-[22px] overflow-hidden"
                    style={{ background: item.tintBg }}
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="px-1.5 pt-4 pb-1.5 flex items-start justify-between gap-2 mt-auto w-full">
                    <div className="min-w-0">
                      <p className="font-semibold text-[15.5px] tracking-[-0.015em] text-[#0B0F17] truncate">
                        {item.title}
                      </p>
                      <p className="text-[12.5px] text-slate-600 mt-0.5 truncate">
                        {item.perk}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-500 shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0B0F17]" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── ZONE 4: INTERACTIVE THEME & DASHBOARD SPOTLIGHT ─── */}
      <section
        id="themes"
        className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 pb-14 scroll-mt-24"
      >
        <div className="w-full rounded-[32px] lg:rounded-[36px] overflow-hidden shadow-[0_28px_72px_-18px_rgba(15,23,42,0.18)] border border-white/75 bg-white/45 backdrop-blur-2xl">
          {/* Dynamic Color Gradient Stage */}
          <div
            className="relative px-6 pt-12 pb-16 sm:px-12 lg:py-16 flex flex-col items-center justify-center transition-all duration-500"
            style={{ background: spotlightCafe.gradient }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center w-full max-w-6xl">
              {/* Left Featured Photo */}
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={spotlightCafe.slug}
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -8 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-full aspect-[16/10] rounded-[28px] overflow-hidden shadow-[0_32px_64px_-16px_rgba(11,15,23,0.42)] border border-white/40"
                  >
                    <img
                      src={spotlightCafe.heroImage}
                      alt={spotlightCafe.name}
                      className="w-full h-full object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Live WhatsApp Automation Feed Preview */}
              <div className="lg:col-span-5">
                <div className="rounded-[26px] bg-white/90 backdrop-blur-xl border border-white p-5 sm:p-6 shadow-[0_24px_56px_-14px_rgba(11,15,23,0.3)]">
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-900/[0.07]">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: spotlightCafe.brandColor }}
                      />
                      <span className="text-[13px] font-bold text-[#0B0F17]">
                        WhatsApp Automations
                      </span>
                    </div>
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      Active
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    {spotlightCafe.recentAutomations.map((row) => (
                      <div
                        key={`${spotlightCafe.slug}-${row.name}`}
                        className="flex items-center justify-between gap-2 rounded-2xl bg-slate-50/90 border border-slate-900/[0.05] px-2.5 sm:px-3.5 py-2.5 sm:py-3"
                      >
                        <div className="min-w-0">
                          <p className="text-[12.5px] sm:text-[13px] font-semibold text-[#0B0F17] truncate">
                            {row.name}
                          </p>
                          <p className="text-[10.5px] sm:text-[11.5px] text-slate-500 whitespace-nowrap">
                            {row.campaign} · {row.time}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 px-2 py-1 text-[10px] sm:text-[11px] font-semibold text-slate-700 shrink-0 whitespace-nowrap">
                          <CheckCircle2
                            className="w-3 h-3"
                            style={{ color: spotlightCafe.brandColor }}
                          />
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Swatch Switcher */}
            <div className="mt-8 flex items-center gap-3.5 stamply-glass-pill rounded-full px-4 py-2 bg-white/85">
              {CAFES.map((cafe) => {
                const selected = cafe.slug === spotlightSlug;
                return (
                  <button
                    key={cafe.slug}
                    type="button"
                    onClick={() => setSpotlightSlug(cafe.slug)}
                    aria-label={`Preview ${cafe.name} theme`}
                    className={`w-8 h-8 rounded-full transition-all duration-200 ${
                      selected
                        ? "ring-2 ring-[#0B0F17] ring-offset-2 scale-110"
                        : "hover:scale-105 opacity-80 hover:opacity-100"
                    }`}
                    style={{ backgroundColor: cafe.brandColor }}
                    title={cafe.name}
                  />
                );
              })}
              <span className="pl-1 text-[12.5px] font-semibold text-[#0B0F17]">
                {spotlightCafe.name}
              </span>
            </div>
          </div>

          {/* Overlapping Frosted Detail Sheet */}
          <div className="relative z-10 -mt-8 rounded-t-[28px] sm:rounded-t-[32px] bg-white/88 backdrop-blur-2xl border-t border-white px-5 py-7 sm:px-12 lg:px-14 sm:py-11 flex flex-wrap items-center justify-between gap-5 sm:gap-6">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-slate-600">
                {spotlightCafe.neighborhood}
              </p>
              <h3 className="mt-1.5 text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-[#0B0F17]">
                {spotlightCafe.name}
              </h3>
              <p className="mt-2.5 sm:mt-3 text-[14.5px] sm:text-[15.5px] text-slate-600 leading-relaxed">
                {spotlightCafe.welcomeDiscount}% welcome offer ·{" "}
                {spotlightCafe.birthdayDiscount}% birthday treat ·{" "}
                {spotlightCafe.winbackDays}-day automated win-back — branded
                end-to-end with zero app downloads.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-5 sm:gap-6 w-full lg:w-auto shrink-0">
              <div className="pr-2">
                <p className="text-[40px] sm:text-[44px] font-bold leading-none tracking-[-0.035em] text-[#0B0F17] tabular-nums">
                  {spotlightCafe.returnRatePct}%
                </p>
                <p className="text-[12px] font-medium text-slate-600 mt-1 tabular-nums">
                  return rate ·{" "}
                  {spotlightCafe.totalCustomers.toLocaleString("en-IN")} members
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
                <a
                  href={LIVE_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-50 border border-[#0B0F17]/15 px-5 py-3.5 sm:py-3 text-[13.5px] font-semibold text-[#0B0F17] shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <QrCode
                    className="w-4 h-4"
                    style={{ color: spotlightCafe.brandColor }}
                  />
                  <span>Try Live App</span>
                </a>
                <a
                  href={WHATSAPP_SETUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B0F17] hover:bg-neutral-800 text-white px-5 py-3.5 sm:py-3 text-[13.5px] font-semibold shadow-[0_12px_28px_rgba(11,15,23,0.22)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span>Request Setup</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ZONE 5: HOW IT WORKS (3 CLEAN STEPS) ─── */}
      <section
        id="how-it-works"
        className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 pb-14 scroll-mt-24"
      >
        <div className="mb-6 px-1">
          <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-slate-600">
            How it works
          </p>
          <h2 className="mt-1 text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#0B0F17]">
            Three steps from walk-in to regular.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="stamply-glass-card rounded-[28px] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:bg-white/80"
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-[13px] font-semibold tracking-[0.12em] text-slate-500">
                    {step.number}
                  </span>
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm"
                    style={{ backgroundColor: step.tint, color: step.accent }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[#0B0F17] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[14.5px] text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ─── ZONE 6: KEY FEATURES GRID (6 COMPACT CARDS) ─── */}
      <section
        id="features"
        className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 pb-14 scroll-mt-24"
      >
        <div className="stamply-glass-card rounded-[32px] lg:rounded-[36px] p-6 sm:p-10 lg:p-12">
          <div className="mb-8">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-slate-600">
              Key Features
            </p>
            <h2 className="mt-1 text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#0B0F17]">
              Built for busy cafes. Zero bloat.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="stamply-glass-tile rounded-[24px] p-6 flex flex-col transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/85"
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4"
                    style={{
                      backgroundColor: feature.tint,
                      color: feature.accent,
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[17px] font-bold tracking-[-0.02em] text-[#0B0F17] mb-1.5">
                    {feature.title}
                  </h3>
                  <p className="text-[13.5px] text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── ZONE 7: CLOSING CTA BAND (NO PUBLIC FIXED PRICES) ─── */}
      <section className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[32px] lg:rounded-[36px] overflow-hidden shadow-[0_28px_72px_-16px_rgba(15,23,42,0.2)] border border-white/80 px-7 py-14 sm:px-14 sm:py-16 text-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.88) 0%, rgba(220,232,255,0.82) 50%, rgba(220,245,238,0.86) 100%)",
          }}
        >
          <span className="stamply-glass-pill rounded-full px-4 py-1.5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#2F6BFF] mb-5">
            Custom Setup · India &amp; Global
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-[-0.038em] leading-[1.04] text-[#0B0F17] max-w-3xl mx-auto">
            Ready to turn walk-ins into regulars?
          </h2>

          <p className="mt-4 text-[16px] sm:text-[18px] text-slate-600 max-w-xl mx-auto leading-relaxed">
            Set up in 3–4 days, branded to match your cafe.
          </p>

          <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5">
            <a
              href={WHATSAPP_SETUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0B0F17] hover:bg-neutral-800 text-white px-6 sm:px-8 py-3.5 sm:py-4 text-[13.5px] sm:text-[14.5px] font-semibold shadow-[0_16px_36px_rgba(11,15,23,0.26)] transition-all duration-300 hover:-translate-y-0.5 w-full sm:w-auto whitespace-nowrap"
            >
              <span className="sm:hidden">Request Setup</span>
              <span className="hidden sm:inline">Request Setup / Get a Quote</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="mailto:hello@coldunestudio.com?subject=Stamply%20Setup%20Inquiry"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/85 hover:bg-white border border-[#0B0F17]/12 text-[#0B0F17] px-6 sm:px-7 py-3.5 sm:py-4 text-[13.5px] sm:text-[14px] font-semibold shadow-sm transition-all duration-300 hover:-translate-y-0.5 w-full sm:w-auto whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-[#2F6BFF] shrink-0" />
              <span>hello@coldunestudio.com</span>
            </a>
          </div>
        </motion.div>
      </section>

      {/* ─── FLOATING CENTERED DARK PILL DOCK (SIGNATURE STAMPLY NAV) ─── */}
      <div className="fixed inset-x-0 bottom-4 sm:bottom-5 z-50 flex justify-center pointer-events-none px-4">
        <nav
          aria-label="Stamply quick navigation"
          className="pointer-events-auto stamply-dark-pill rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 flex items-center gap-3 sm:gap-5 text-white"
        >
          <button
            type="button"
            onClick={() => scrollToSection("stamply-demo")}
            className="text-[12.5px] sm:text-[13px] font-semibold text-white/85 hover:text-white transition-colors"
          >
            Demo
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("passes")}
            className="text-[12.5px] sm:text-[13px] font-semibold text-white/85 hover:text-white transition-colors"
          >
            Passes
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("themes")}
            className="hidden sm:inline-block text-[13px] font-semibold text-white/85 hover:text-white transition-colors"
          >
            Themes
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("features")}
            className="hidden sm:inline-block text-[13px] font-semibold text-white/85 hover:text-white transition-colors"
          >
            Features
          </button>
          <span className="w-px h-4 bg-white/20" aria-hidden="true" />
          <a
            href={WHATSAPP_QUOTE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#0B0F17] px-3.5 py-1 text-[12px] sm:text-[12.5px] font-semibold hover:bg-white/90 transition-colors whitespace-nowrap"
          >
            Get Quote
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </nav>
      </div>

      {/* ─── INTERACTIVE VIDEO MODAL (TRIGGERED BY HERO PLAY RING) ─── */}
      <AnimatePresence>
        {videoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-[#0B0F17]/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setVideoModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-[24px] overflow-hidden bg-black border border-white/20 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close demo video"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/90 text-[#0B0F17] flex items-center justify-center shadow-lg hover:bg-white"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="aspect-video w-full">
                <video
                  src="/videos/stamply-launch.mp4"
                  poster="/videos/stamply-poster.jpg"
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
