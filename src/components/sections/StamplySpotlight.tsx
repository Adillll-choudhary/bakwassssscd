"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";

const WHATSAPP_SETUP_URL =
  "https://wa.me/919310024091?text=Hi%20Coldune%20Studio%2C%20we'd%20like%20to%20set%20up%20Stamply%20for%20our%20cafe.";

const THEME_PREVIEWS = [
  {
    id: "cinnacin",
    name: "Cinnacin",
    city: "Bengaluru",
    color: "#2F6BFF",
    softBg: "rgba(47, 107, 255, 0.12)",
    returnRate: "68%",
    members: "1,284",
    gradient: "linear-gradient(155deg, #1E40AF 0%, #2F6BFF 50%, #7CC4FF 100%)",
  },
  {
    id: "brew",
    name: "BREW",
    city: "Noida",
    color: "#D92D20",
    softBg: "rgba(217, 45, 32, 0.12)",
    returnRate: "62%",
    members: "946",
    gradient: "linear-gradient(155deg, #B42318 0%, #D92D20 48%, #FB7185 100%)",
  },
  {
    id: "verdant",
    name: "Verdant",
    city: "Mumbai",
    color: "#0F766E",
    softBg: "rgba(15, 118, 110, 0.12)",
    returnRate: "74%",
    members: "1,512",
    gradient: "linear-gradient(155deg, #065F46 0%, #0F766E 48%, #34D399 100%)",
  },
] as const;

function StamplyMark({ color = "#2563EB" }: { color?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={30}
      height={30}
      fill="none"
      aria-hidden="true"
      className="shrink-0 transition-all duration-300"
    >
      <rect x="8" y="8" width="240" height="240" rx="64" fill={color} />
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

export default function StamplySpotlight() {
  const [activeId, setActiveId] = useState<string>("cinnacin");
  const activeTheme =
    THEME_PREVIEWS.find((t) => t.id === activeId) ?? THEME_PREVIEWS[0];

  return (
    <section
      id="stamply-spotlight"
      className="relative z-20 w-full bg-[#030305] py-16 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Subtle dark-page halo contrasting the sunlit Stamply portal */}
      <div
        className="absolute inset-0 pointer-events-none opacity-65 transition-all duration-700"
        style={{
          background: `radial-gradient(760px circle at 50% 50%, ${activeTheme.color}22, transparent 70%)`,
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto stamply-font stamply-cursor-scope">
        {/* Distinct product-world label above the sunlit card */}
        <div className="flex items-center justify-between gap-4 mb-5 px-2">
          <div className="inline-flex items-center gap-2.5 text-white/60 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em]">
            <span
              className="w-2 h-2 rounded-full transition-colors duration-300"
              style={{
                backgroundColor: activeTheme.color,
                boxShadow: `0 0 12px ${activeTheme.color}`,
              }}
            />
            <span>Coldune SaaS Division · Separate Product Identity</span>
          </div>
          <Link
            href="/stamply"
            className="hidden sm:inline-flex items-center gap-1.5 text-white/65 hover:text-white font-mono text-[10px] uppercase tracking-[0.22em] transition-colors"
          >
            <span>Open Product Page</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>

        {/* Full-Width Sunlit Apple-Mesh Glass Card (Intentionally distinct from Coldune's dark UI) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="stamply-mesh-card relative rounded-[32px] lg:rounded-[40px] border border-white/85 overflow-hidden shadow-[0_36px_110px_-20px_rgba(15,23,42,0.55),0_0_0_1px_rgba(255,255,255,0.4)_inset]"
        >
          {/* Dynamic soft accent glow responding to swatch */}
          <div
            className="absolute -top-32 -right-24 w-[460px] h-[460px] rounded-full blur-[110px] pointer-events-none opacity-35 transition-all duration-700"
            style={{ backgroundColor: activeTheme.color }}
          />

          <div className="relative z-10 p-6 sm:p-10 lg:p-12 xl:p-14">
            {/* Top Bar inside Spotlight Card: Stamply Wordmark + Eyebrow + Interactive Cafe Swatches */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 sm:gap-4 mb-6 sm:mb-8 lg:mb-10">
              <div className="flex items-center justify-between sm:justify-start flex-wrap gap-2 sm:gap-3">
                <Link
                  href="/stamply"
                  className="stamply-glass-pill rounded-full pl-1.5 pr-3.5 py-1.5 inline-flex items-center gap-2 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <StamplyMark color={activeTheme.color} />
                  <span className="text-[15px] sm:text-[16px] font-bold tracking-[-0.025em] text-[#0B0F17]">
                    Stamply
                  </span>
                </Link>

                <span className="stamply-glass-pill rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#0B0F17] whitespace-nowrap">
                  BUILT IN-HOUSE · SAAS
                </span>
              </div>

              {/* Live Theme Swatch Switcher */}
              <div className="stamply-glass-pill rounded-full px-3 py-1.5 inline-flex items-center gap-2.5 self-start sm:self-auto">
                <span className="text-[11px] font-semibold text-slate-600 pl-1">
                  Theme
                </span>
                {THEME_PREVIEWS.map((theme) => {
                  const selected = theme.id === activeId;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setActiveId(theme.id)}
                      aria-label={`Preview ${theme.name} theme`}
                      title={`${theme.name} · ${theme.city}`}
                      className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full transition-all duration-200 ${
                        selected
                          ? "ring-2 ring-[#0B0F17] ring-offset-2 scale-110"
                          : "opacity-75 hover:opacity-100 hover:scale-105"
                      }`}
                      style={{ backgroundColor: theme.color }}
                    />
                  );
                })}
                <span className="text-[11.5px] sm:text-[12px] font-semibold text-[#0B0F17] pr-1">
                  {activeTheme.name}
                </span>
              </div>
            </div>

            {/* Main 2-Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6 flex flex-col items-start text-left">
                <h2 className="text-[1.72rem] sm:text-[2.65rem] lg:text-[3rem] xl:text-[3.35rem] font-bold tracking-[-0.038em] leading-[1.06] sm:leading-[1.03] text-[#0B0F17]">
                  Stamply — Turn walk-in cafe guests into{" "}
                  <span
                    className="transition-colors duration-500"
                    style={{ color: activeTheme.color }}
                  >
                    repeat regulars.
                  </span>
                </h2>

                <p className="mt-4 sm:mt-5 text-[14.5px] sm:text-[17px] text-slate-600 leading-[1.58] tracking-[-0.01em] max-w-xl">
                  Table-QR loyalty, single-use coupon locks, and automated
                  birthday &amp; 30-day win-back offers on WhatsApp. Zero app
                  downloads.
                </p>

                {/* Crisp Frosted Feature Pills (2-up grid on phone, flex wrap on tablet+) */}
                <div className="mt-5 sm:mt-6 grid grid-cols-2 sm:flex sm:flex-wrap gap-2 w-full sm:w-auto">
                  {[
                    "Zero app downloads",
                    "Single-use lock",
                    "WhatsApp Cloud API",
                    `${activeTheme.returnRate} avg return`,
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full bg-white/80 border border-white px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-[12px] font-semibold text-[#0B0F17] shadow-[0_4px_12px_rgba(15,23,42,0.05)] text-center sm:text-left whitespace-nowrap"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                  <Link
                    href="/stamply"
                    className="group/btn inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0B0F17] hover:bg-neutral-800 text-white px-6 sm:px-7 py-3.5 sm:py-4 text-[13.5px] sm:text-[14px] font-semibold tracking-[-0.01em] shadow-[0_16px_36px_rgba(11,15,23,0.24)] transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <span>Explore Stamply</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    />
                  </Link>

                  <a
                    href={WHATSAPP_SETUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/wa inline-flex items-center justify-center gap-2 rounded-full bg-white/85 hover:bg-white border border-[#0B0F17]/12 text-[#0B0F17] px-6 sm:px-7 py-3.5 sm:py-4 text-[13.5px] sm:text-[14px] font-semibold tracking-[-0.01em] shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <span>Request Setup</span>
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover/wa:translate-x-0.5 group-hover/wa:-translate-y-0.5"
                      style={{ color: activeTheme.color }}
                    />
                  </a>
                </div>
              </div>

              {/* Right Video Stage styled like Stamply's Gradient Showcase Frame */}
              <div className="lg:col-span-6">
                <Link
                  href="/stamply"
                  aria-label="Explore Stamply product showcase"
                  className="group relative block rounded-[24px] sm:rounded-[28px] p-2.5 sm:p-4 transition-all duration-500 shadow-[0_28px_72px_-16px_rgba(15,23,42,0.28)]"
                  style={{ background: activeTheme.gradient }}
                >
                  <div className="relative aspect-video w-full rounded-[18px] sm:rounded-[20px] overflow-hidden bg-[#0B0F17] border border-white/40 shadow-[0_18px_40px_rgba(11,15,23,0.3)]">
                    <video
                      src="/videos/stamply-launch.mp4"
                      poster="/videos/stamply-poster.jpg"
                      playsInline
                      muted
                      loop
                      autoPlay
                      preload="auto"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/40 via-transparent to-transparent pointer-events-none" />

                    {/* Top Right Frosted Play Indicator */}
                    <span className="absolute top-3 right-3 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/88 backdrop-blur-md text-[#0B0F17] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play size={13} className="fill-current ml-0.5" />
                    </span>
                  </div>

                  {/* Bottom Floating Frosted Bar (non-truncating on narrow phones) */}
                  <div className="mt-2.5 sm:mt-3 px-1.5 sm:px-2 flex items-center justify-between gap-2 text-white">
                    <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                      <span className="text-[11.5px] sm:text-[12.5px] font-semibold truncate">
                        {activeTheme.name}
                        <span className="hidden sm:inline"> · {activeTheme.city}</span>
                      </span>
                    </div>
                    <span className="text-[10.5px] sm:text-[12px] font-semibold bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-2.5 sm:px-3 py-1 tabular-nums whitespace-nowrap shrink-0">
                      {activeTheme.members}
                      <span className="hidden sm:inline"> members</span> · {activeTheme.returnRate}
                      <span className="hidden sm:inline"> return</span>
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
