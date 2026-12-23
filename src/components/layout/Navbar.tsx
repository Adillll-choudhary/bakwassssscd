"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ArrowUpRight, ArrowRight, Play } from "lucide-react";
import clsx from "clsx";
import Image from "next/image";
import ContactForm from "../ui/ContactForm";
import { useContactModal } from "@/context/ContactModalContext";
import { SlotHoverText } from "../ui/kinetic";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Work", href: "/work" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "About", href: "/about" },
];

const STAMPLY_THEMES = [
    { id: "cinnacin", name: "Cinnacin", color: "#2563EB", stat: "68% return" },
    { id: "brew", name: "BREW", color: "#D92D20", stat: "62% return" },
    { id: "verdant", name: "Verdant", color: "#0F766E", stat: "74% return" },
] as const;

const StamplyNavEmblem = ({ size = 20, color = "#2563EB" }: { size?: number; color?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        width={size}
        height={size}
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-all duration-300"
    >
        <rect x="8" y="8" width="240" height="240" rx="64" fill={color} />
        <path
            d="M174 82 C158 64, 132 58, 108 66 C76 76, 58 106, 62 138 C66 172, 95 196, 130 196 C158 196, 181 180, 190 156"
            stroke="#FAF6EE"
            strokeWidth="24"
            strokeLinecap="round"
        />
        <path
            d="M159 102 C148 91, 129 88, 114 95 C97 103, 90 122, 95 140 C100 158, 118 168, 136 164 C150 161, 160 150, 161 137 C162 126, 154 117, 144 117 C134 117, 127 125, 129 134"
            stroke="#F8B84E"
            strokeWidth="15"
            strokeLinecap="round"
        />
        <circle cx="131" cy="133" r="7" fill="#FAF6EE" />
    </svg>
);

const workCategories = [
    { name: "Shoots", slug: "shoots", icon: "📸" },
    { name: "Branding", slug: "branding", icon: "✨" },
    { name: "Edits", slug: "edits", icon: "✂️" },
    { name: "AI Content", slug: "ai-content", icon: "🤖" },
    { name: "Websites", slug: "websites", icon: "🌐" },
    { name: "Instagram Posts", slug: "instagram-posts", icon: "📱" },
    { name: "Strategic Growth", slug: "strategic-growth", icon: "🚀" },
    { name: "Logos", slug: "logos", icon: "💎" },
    { name: "Ads", slug: "ads", icon: "📢" },
];





const RollText = ({ text }: { text: string }) => {
    return <SlotHoverText cloneClassName="text-[#3CFF8F]">{text}</SlotHoverText>;
};

export default function Navbar() {
    const pathname = usePathname();
    const isStamply = pathname?.startsWith("/stamply") ?? false;
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { isOpen, openModal, closeModal } = useContactModal();
    const [hasPreloaded, setHasPreloaded] = useState(false);
    const [workDropdownOpen, setWorkDropdownOpen] = useState(false);
    const [stamplyPreviewOpen, setStamplyPreviewOpen] = useState(false);
    const [stamplyThemeId, setStamplyThemeId] = useState<string>("cinnacin");
    const [isHovered, setIsHovered] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const stamplyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const activeStamplyTheme =
        STAMPLY_THEMES.find((t) => t.id === stamplyThemeId) ?? STAMPLY_THEMES[0];

    const openStamplyPreview = () => {
        if (stamplyTimeoutRef.current) {
            clearTimeout(stamplyTimeoutRef.current);
            stamplyTimeoutRef.current = null;
        }
        setStamplyPreviewOpen(true);
    };

    const scheduleCloseStamplyPreview = () => {
        if (stamplyTimeoutRef.current) clearTimeout(stamplyTimeoutRef.current);
        stamplyTimeoutRef.current = setTimeout(() => {
            setStamplyPreviewOpen(false);
        }, 140);
    };

    useEffect(() => {
        return () => {
            if (stamplyTimeoutRef.current) clearTimeout(stamplyTimeoutRef.current);
        };
    }, []);

    // Lock background scroll when mobile menu is open (prevents dual scrollbars)
    useEffect(() => {
        if (!mobileMenuOpen) return;
        const prevBodyOverflow = document.body.style.overflow;
        const prevHtmlOverflow = document.documentElement.style.overflow;
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = prevBodyOverflow;
            document.documentElement.style.overflow = prevHtmlOverflow;
        };
    }, [mobileMenuOpen]);

    const mounted = useSyncExternalStore(
        () => () => {},
        () => true,
        () => false
    );

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        const handlePreloaderComplete = () => {
            setHasPreloaded(true);
        };

        if (typeof window !== 'undefined' && (window as unknown as { preloaderDone?: boolean }).preloaderDone) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setHasPreloaded(true);
        }

        window.addEventListener("scroll", handleScroll);
        window.addEventListener("preloader-complete", handlePreloaderComplete);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("preloader-complete", handlePreloaderComplete);
        };
    }, []);

    // Close work dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (workDropdownOpen && dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setWorkDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [workDropdownOpen]);

    if (!mounted) return null;

    // User requested the navbar to stay permanently open/expanded, rather than collapsing on scroll
    return (
        <>
            {/* Minimalist Full-Width Navbar */}
            <motion.header 
                initial={{ y: -50, opacity: 0 }}
                animate={hasPreloaded ? { y: 0, opacity: 1 } : { y: -50, opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="fixed top-0 left-0 w-full z-[999] pl-2 pr-2 py-2 md:pl-4 md:pr-4 md:py-3 flex justify-between items-center pointer-events-none font-sans"
            >
                {/* --- LEFT: LOGO --- */}
                <div className="flex justify-start pointer-events-auto cursor-pointer">
                    <Link
                        href="/"
                        className={clsx(
                            "block hover:scale-105 transition-all duration-300",
                            (isStamply || isScrolled) && "rounded-full bg-[#0B0F17]/86 backdrop-blur-2xl px-3 md:px-4 py-1 border border-white/15 shadow-[0_10px_28px_rgba(11,15,23,0.28)]"
                        )}
                    >
                        <Image 
                            src="/coldune-studio-logo-3.webp" 
                            alt="Coldune Studio" 
                            width={280} 
                            height={90} 
                            className={clsx(
                                "object-contain w-auto transition-all duration-300",
                                (isStamply || isScrolled) ? "h-[34px] md:h-[46px]" : "h-[46px] md:h-[85px]"
                            )}
                            priority
                        />
                    </Link>
                </div>

                {/* --- RIGHT: NAVIGATION & CTA --- */}
                <div
                    className={clsx(
                        "flex items-center gap-3 md:gap-4 lg:gap-6 pointer-events-auto transition-all duration-300",
                        (isStamply || isScrolled) && "rounded-full bg-[#0B0F17]/86 backdrop-blur-2xl px-3.5 md:px-6 py-2 md:py-2.5 border border-white/15 shadow-[0_10px_28px_rgba(11,15,23,0.28)]"
                    )}
                >
                    {/* Desktop Links */}
                    <div className="hidden md:flex flex-row gap-4 lg:gap-6 items-center">
                        {navLinks.map((link) => (
                            <Link 
                                key={link.name} 
                                href={link.href} 
                                className="relative group cursor-pointer py-1 mt-1 text-[#D4D4D4] text-[11px] md:text-[13px] font-universo font-black tracking-widest uppercase transition-colors"
                            >
                                <RollText text={link.name} />
                            </Link>
                        ))}
                    </div>

                    {/* Visual Divider separating Coldune Studio links from Standalone SaaS Product */}
                    <span className="hidden md:block w-px h-4 bg-white/25" aria-hidden="true" />

                    {/* Standalone Stamply SaaS Product Pill with Live Apple-Glass Hover Preview Card */}
                    <div
                        className="relative hidden md:block"
                        onMouseEnter={openStamplyPreview}
                        onMouseLeave={scheduleCloseStamplyPreview}
                    >
                        <Link
                            href="/stamply"
                            onFocus={openStamplyPreview}
                            onClick={() => setStamplyPreviewOpen(false)}
                            className={clsx(
                                "group relative inline-flex items-center gap-2 rounded-full pl-1.5 pr-3 py-1.5 stamply-font transition-all duration-300 hover:-translate-y-0.5 overflow-hidden border",
                                isStamply
                                    ? "bg-[#2563EB] text-white border-[#7CC4FF]/60 shadow-[0_0_26px_rgba(37,99,235,0.55)]"
                                    : "bg-white/95 text-[#0B0F17] border-white shadow-[0_0_22px_rgba(47,107,255,0.36)] hover:shadow-[0_0_32px_rgba(47,107,255,0.58)]"
                            )}
                            style={{
                                boxShadow: isStamply
                                    ? `0 0 26px ${activeStamplyTheme.color}88`
                                    : `0 0 0 2px ${activeStamplyTheme.color}28, 0 10px 26px ${activeStamplyTheme.color}48`,
                            }}
                        >
                            {/* Subtle glass sweep sheen on hover */}
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/55 to-transparent"
                            />

                            {/* Rotating Emblem */}
                            <span className="relative z-10 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">
                                <StamplyNavEmblem size={22} color={activeStamplyTheme.color} />
                            </span>

                            <span className="relative z-10 text-[12.5px] font-bold tracking-[-0.02em] leading-none">
                                Stamply
                            </span>

                            {/* Live Pulsing Dot + SaaS Micro Badge */}
                            <span
                                className={clsx(
                                    "relative z-10 inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.08em] px-1.5 py-0.5 rounded-full leading-none",
                                    isStamply
                                        ? "bg-white/20 text-white"
                                        : "bg-[#2563EB]/10 text-[#0B0F17]"
                                )}
                            >
                                <span
                                    className="relative flex h-1.5 w-1.5"
                                    aria-hidden="true"
                                >
                                    <span
                                        className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                                        style={{ backgroundColor: isStamply ? "#fff" : activeStamplyTheme.color }}
                                    />
                                    <span
                                        className="relative inline-flex rounded-full h-1.5 w-1.5"
                                        style={{ backgroundColor: isStamply ? "#fff" : activeStamplyTheme.color }}
                                    />
                                </span>
                                SaaS
                            </span>

                            <ArrowUpRight
                                size={13}
                                strokeWidth={2.5}
                                className={clsx(
                                    "relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                                    isStamply ? "text-white/95" : "text-[#2563EB]"
                                )}
                                style={{ color: isStamply ? "#ffffff" : activeStamplyTheme.color }}
                            />
                        </Link>

                        {/* Hover Product Preview Popover (Sunlit Apple-Glass World) */}
                        <AnimatePresence>
                            {stamplyPreviewOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                                    className="absolute right-0 top-full pt-3 z-[1000] w-[332px] stamply-font stamply-cursor-scope"
                                >
                                    <div className="stamply-mesh-card rounded-[26px] border border-white/90 p-3.5 shadow-[0_28px_72px_-12px_rgba(11,15,23,0.48),0_0_0_1px_rgba(255,255,255,0.5)_inset] overflow-hidden">
                                        {/* Top Header */}
                                        <div className="flex items-center justify-between gap-2 px-1 pb-2.5">
                                            <div className="flex items-center gap-2">
                                                <StamplyNavEmblem size={24} color={activeStamplyTheme.color} />
                                                <div className="leading-none">
                                                    <p className="text-[13px] font-bold text-[#0B0F17] tracking-[-0.02em]">
                                                        Stamply
                                                    </p>
                                                    <p className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-slate-600 mt-0.5">
                                                        In-House SaaS Product
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Mini Live Theme Dots */}
                                            <div className="flex items-center gap-1.5 bg-white/80 border border-white rounded-full px-2 py-1 shadow-sm">
                                                {STAMPLY_THEMES.map((theme) => (
                                                    <button
                                                        key={theme.id}
                                                        type="button"
                                                        aria-label={`Preview ${theme.name} color`}
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            setStamplyThemeId(theme.id);
                                                        }}
                                                        className={clsx(
                                                            "w-3.5 h-3.5 rounded-full transition-all duration-200",
                                                            theme.id === stamplyThemeId
                                                                ? "ring-2 ring-[#0B0F17] ring-offset-1 scale-110"
                                                                : "opacity-70 hover:opacity-100"
                                                        )}
                                                        style={{ backgroundColor: theme.color }}
                                                    />
                                                ))}
                                            </div>
                                        </div>

                                        {/* Mini Visual Preview Card */}
                                        <Link
                                            href="/stamply"
                                            onClick={() => setStamplyPreviewOpen(false)}
                                            className="group/preview relative block aspect-[16/9] w-full rounded-[18px] overflow-hidden border border-white/80 shadow-[0_12px_28px_-8px_rgba(15,23,42,0.22)] bg-[#0B0F17]"
                                        >
                                            <img
                                                src="/videos/stamply-poster.jpg"
                                                alt="Stamply product dashboard preview"
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover/preview:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/55 via-transparent to-transparent" />
                                            <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                                                <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#0B0F17] shadow-sm">
                                                    <Play size={9} className="fill-current" />
                                                    100s Demo
                                                </span>
                                                <span
                                                    className="rounded-full px-2.5 py-1 text-[10px] font-bold text-white shadow-sm tabular-nums transition-colors duration-300"
                                                    style={{ backgroundColor: activeStamplyTheme.color }}
                                                >
                                                    {activeStamplyTheme.name} · {activeStamplyTheme.stat}
                                                </span>
                                            </div>
                                        </Link>

                                        {/* Copy */}
                                        <div className="px-1 pt-3 pb-2.5">
                                            <p className="text-[13.5px] font-bold tracking-[-0.02em] text-[#0B0F17] leading-snug">
                                                Turn walk-in cafe guests into repeat regulars.
                                            </p>
                                            <p className="text-[11.5px] text-slate-600 mt-1 leading-relaxed">
                                                Table-QR loyalty, single-use coupon locks &amp; automated WhatsApp offers. Zero apps.
                                            </p>
                                        </div>

                                        {/* Actions */}
                                        <div className="grid grid-cols-2 gap-2">
                                            <Link
                                                href="/stamply"
                                                onClick={() => setStamplyPreviewOpen(false)}
                                                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0B0F17] hover:bg-neutral-800 text-white py-2.5 px-3 text-[11.5px] font-semibold transition-all duration-200 hover:-translate-y-0.5"
                                            >
                                                <span>Explore</span>
                                                <ArrowRight size={12} />
                                            </Link>
                                            <a
                                                href="https://stamplybycoldune.netlify.app/"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center gap-1 rounded-full bg-white/90 hover:bg-white border border-[#0B0F17]/12 text-[#0B0F17] py-2.5 px-3 text-[11.5px] font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                                            >
                                                <span>Live App</span>
                                                <ArrowUpRight size={12} style={{ color: activeStamplyTheme.color }} />
                                            </a>
                                        </div>

                                        <p className="text-center text-[9.5px] font-medium text-slate-500 mt-2.5">
                                            Different brand world · Built by Coldune Studio
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* CTA Button */}
                    <button 
                        onClick={openModal}
                        className="relative group cursor-pointer py-1 mt-0 md:mt-1 text-[#D4D4D4] text-[10px] sm:text-[11px] md:text-[13px] font-universo font-black tracking-wider md:tracking-widest uppercase whitespace-nowrap"
                    >
                        <RollText text="Start Project" />
                    </button>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button 
                            className="text-[#D4D4D4] hover:text-white transition-colors p-0.5"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-[998] bg-[#050505] pt-24 pb-8 px-6 flex flex-col items-center justify-center text-center overflow-y-auto"
                    >
                        <div className="flex flex-col gap-1 w-full max-w-[380px]">
                            {navLinks.map((link, idx) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="relative group px-4 py-2.5 w-full flex justify-center items-center overflow-hidden rounded-full"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <motion.span
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.08 + idx * 0.04 }}
                                        className="text-[1.75rem] sm:text-4xl font-universo font-black text-[#A8BEA4] group-hover:text-[#3CFF8F] uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-300"
                                    >
                                        {link.name}
                                    </motion.span>
                                </Link>
                            ))}
                        </div>

                        {/* Distinct Standalone Product Card in Mobile Menu */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.32 }}
                            className="mt-6 pt-5 border-t border-white/10 w-full max-w-[380px] stamply-font"
                        >
                            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45 mb-3">
                                Separate In-House SaaS Product
                            </p>
                            <Link
                                href="/stamply"
                                onClick={() => setMobileMenuOpen(false)}
                                className="w-full rounded-[22px] bg-white text-[#0B0F17] p-3.5 flex items-center justify-between gap-3 shadow-[0_16px_40px_rgba(37,99,235,0.28)]"
                            >
                                <div className="flex items-center gap-3 text-left min-w-0">
                                    <StamplyNavEmblem size={36} />
                                    <div className="min-w-0">
                                        <div className="flex items-center gap-2">
                                            <span className="text-[17px] font-bold tracking-[-0.025em] leading-none">
                                                Stamply
                                            </span>
                                            <span className="text-[9px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded-full bg-[#2563EB]/12 text-[#2563EB]">
                                                SaaS
                                            </span>
                                        </div>
                                        <p className="text-[11.5px] text-slate-600 mt-1 truncate">
                                            Cafe QR loyalty &amp; WhatsApp retention
                                        </p>
                                    </div>
                                </div>
                                <ArrowUpRight size={18} className="text-[#2563EB] shrink-0" />
                            </Link>
                        </motion.div>
                        
                        <motion.button 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            onClick={() => {
                                openModal();
                                setMobileMenuOpen(false);
                            }}
                            className="mt-6 w-full max-w-[380px] py-4 rounded-full bg-[#064E3B] text-white text-base font-bold hover:bg-[#065F46] transition-colors duration-300"
                        >
                            <SlotHoverText>Start Project</SlotHoverText>
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Contact Form Modal */}
            <ContactForm isOpen={isOpen} onClose={closeModal} />
        </>
    );
}



