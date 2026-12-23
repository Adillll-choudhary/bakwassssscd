"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import LegalModal from "../ui/LegalModal";
import { useContactModal } from "@/context/ContactModalContext";
import {
    SlotHoverText,
    MaskedLineReveal,
    EditorialFadeRise,
    HoverRosterGroup,
    HoverRosterItem,
    HoverRosterTitle,
    RollingIndexCounter,
    KineticWordCycle,
} from "../ui/kinetic";

const dynamicWords = [
    "Iconic",
    "Unstoppable",
    "Dominant",
    "Unforgettable"
];

export default function Footer() {
    const pathname = usePathname();
    const { openModal } = useContactModal();
    const [subscribed, setSubscribed] = useState(false);
    const [email, setEmail] = useState("");
    const [legalState, setLegalState] = useState<{ isOpen: boolean; type: "privacy" | "terms" }>({
        isOpen: false,
        type: "privacy"
    });

    // Skip footer on the interactive fullscreen drag selector
    if (pathname === "/case-studies") {
        return null;
    }

    const openLegal = (type: "privacy" | "terms") => {
        setLegalState({ isOpen: true, type });
    };

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email.trim()) {
            setSubscribed(true);
            setEmail("");
            setTimeout(() => setSubscribed(false), 4000);
        }
    };

    return (
        <footer className="w-full bg-[#030305] text-white border-t border-white/10 relative overflow-hidden z-20">
            {/* Ambient Lighting & Scanline Glow */}
            <div 
                className="absolute inset-0 pointer-events-none opacity-40 z-0"
                style={{
                    background: "radial-gradient(1200px circle at 50% 0%, rgba(60, 255, 143, 0.08), transparent 70%)"
                }}
            />
            <div 
                className="absolute inset-0 opacity-[0.02] pointer-events-none z-0" 
                style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
            />

            <LegalModal 
                isOpen={legalState.isOpen} 
                onClose={() => setLegalState((prev) => ({ ...prev, isOpen: false }))} 
                type={legalState.type} 
            />

            <div className="container mx-auto px-6 sm:px-10 lg:px-16 pt-24 sm:pt-32 pb-16 relative z-10">
                
                {/* ─── TOP SECTION: MONUMENTAL CALL-TO-ACTION ─── */}
                <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-12 lg:gap-16 pb-20 sm:pb-28 border-b border-white/10">
                    <div className="max-w-4xl">
                        {/* Monumental Dual Typography Heading */}
                        <h2 className="text-[1.9rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] font-universo font-black uppercase text-white tracking-tight leading-[0.92] sm:leading-[0.88] max-w-full">
                            <MaskedLineReveal autoSplit={false} className="inline-block">
                                LETS BUILD SOMETHING
                            </MaskedLineReveal>
                            <br />
                            <span className="inline-block relative mt-2 -rotate-[2deg] sm:-rotate-[4deg]">
                                <KineticWordCycle
                                    words={dynamicWords}
                                    intervalMs={2400}
                                    wordClassName="font-siestha normal-case text-[#3CFF8F] tracking-normal text-[2.65rem] sm:text-7xl md:text-8xl lg:text-[7rem] xl:text-[8rem] drop-shadow-[0_4px_35px_rgba(60,255,143,0.45)]"
                                />
                            </span>
                        </h2>
                    </div>

                    {/* Action Hub */}
                    <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-6 w-full lg:w-auto">
                        <button
                            onClick={openModal}
                            className="group inline-flex items-center justify-center gap-4 px-8 sm:px-10 py-5 rounded-full bg-[#3CFF8F] text-black font-universo font-black text-xs sm:text-sm uppercase tracking-[0.2em] shadow-[0_0_40px_rgba(60,255,143,0.45)] hover:shadow-[0_0_65px_rgba(60,255,143,0.85)] hover:scale-105 active:scale-95 transition-all duration-300 w-full sm:w-auto cursor-pointer"
                        >
                            <SlotHoverText>START A PROJECT</SlotHoverText>
                            <div className="w-7 h-7 rounded-full bg-black text-[#3CFF8F] flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                                <ArrowUpRight size={16} strokeWidth={3} />
                            </div>
                        </button>

                        <a 
                            href="mailto:hello@coldunestudio.com"
                            className="inline-flex items-center gap-2.5 text-white/70 hover:text-[#3CFF8F] font-mono text-xs sm:text-sm tracking-[0.2em] uppercase transition-colors group"
                        >
                            <Mail size={14} className="text-[#3CFF8F] group-hover:scale-110 transition-transform" />
                            <SlotHoverText>hello@coldunestudio.com</SlotHoverText>
                        </a>
                    </div>
                </div>

                {/* ─── MIDDLE SECTION: 4-COLUMN HIGH-PRECISION GRID ─── */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 py-20 border-b border-white/10">
                    
                    {/* Column 1: Global Presence & Direct Contacts */}
                    <div className="space-y-6">
                        <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#3CFF8F] font-bold block">
                            <RollingIndexCounter value="01" /> DIRECT CONTACT
                        </span>
                        
                        <div className="space-y-4 text-sm text-white/80 leading-relaxed font-sans">
                            <div>
                                <p className="font-universo font-black uppercase text-xs tracking-wider text-white">
                                    Studio Headquarters
                                </p>
                                <p className="text-white/60 text-xs mt-1">
                                    Greater Noida, Delhi NCR, India
                                </p>
                                <div className="mt-2 space-y-1 font-mono text-xs text-[#3CFF8F]">
                                    <a href="tel:+919310024091" className="block hover:underline">
                                        <SlotHoverText>+91 93100 24091</SlotHoverText>
                                    </a>
                                </div>
                            </div>

                            <div className="pt-2 border-t border-white/5">
                                <p className="font-universo font-black uppercase text-xs tracking-wider text-white">
                                    Direct Inquiries
                                </p>
                                <div className="mt-2 space-y-1.5 font-mono text-xs text-[#3CFF8F]">
                                    <a href="mailto:info@coldunestudio.com" className="block hover:underline">
                                        <SlotHoverText>info@coldunestudio.com</SlotHoverText>
                                    </a>
                                    <a href="mailto:hello@coldunestudio.com" className="block hover:underline">
                                        <SlotHoverText>hello@coldunestudio.com</SlotHoverText>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Navigation Hubs */}
                    <div className="space-y-6">
                        <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#3CFF8F] font-bold block">
                            <RollingIndexCounter value="02" /> ARCHIVE NAVIGATION
                        </span>

                        <HoverRosterGroup className="space-y-3 font-universo font-black text-xs uppercase tracking-[0.18em]">
                            {[
                                { name: "Home", href: "/" },
                                { name: "Selected Work", href: "/work" },
                                { name: "Services and Retainers", href: "/services" },
                                { name: "About and Founders", href: "/about" },
                                { name: "Case Studies", href: "/case-studies" },
                                { name: "Contact Nexus", href: "/contact" }
                            ].map((item, idx) => (
                                <HoverRosterItem key={item.name} id={item.name}>
                                    <Link 
                                        href={item.href}
                                        className="group inline-flex items-center gap-2.5 text-white/70 hover:text-white transition-colors"
                                    >
                                        <span className="font-mono text-[9px] text-[#3CFF8F]/60 group-hover:text-[#3CFF8F] transition-colors">
                                            0{idx + 1}
                                        </span>
                                        <HoverRosterTitle>
                                            <SlotHoverText>{item.name}</SlotHoverText>
                                        </HoverRosterTitle>
                                        <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 text-[#3CFF8F] transition-opacity" />
                                    </Link>
                                </HoverRosterItem>
                            ))}
                        </HoverRosterGroup>
                    </div>

                    {/* Column 3: Capabilities & Disciplines */}
                    <div className="space-y-6">
                        <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#3CFF8F] font-bold block">
                            <RollingIndexCounter value="03" /> CORE CAPABILITIES
                        </span>

                        <HoverRosterGroup className="space-y-3 text-xs font-sans text-white/70">
                            {[
                                { name: "Branding & Visual Identity", href: "/work/branding" },
                                { name: "Immersive Web Experiences", href: "/work/websites" },
                                { name: "AI Content & Synthetic Motion", href: "/work/ai-content" },
                                { name: "Commercial & Automotive Shoots", href: "/work/shoots" },
                                { name: "High-Retention Editorial", href: "/work/edits" },
                                { name: "Strategic Growth Engineering", href: "/work/strategic-growth" }
                            ].map((cap) => (
                                <HoverRosterItem key={cap.name} id={cap.name}>
                                    <Link 
                                        href={cap.href}
                                        className="group inline-flex items-center gap-2 hover:text-[#3CFF8F] transition-colors"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-[#3CFF8F] transition-colors" />
                                        <HoverRosterTitle className="font-medium">
                                            <SlotHoverText>{cap.name}</SlotHoverText>
                                        </HoverRosterTitle>
                                    </Link>
                                </HoverRosterItem>
                            ))}
                        </HoverRosterGroup>
                    </div>

                    {/* Column 4: Broadcast Signals & Communications */}
                    <div className="space-y-6">
                        <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#3CFF8F] font-bold block">
                            <RollingIndexCounter value="04" /> BROADCAST & INTEL
                        </span>

                        <div className="space-y-4">
                            <EditorialFadeRise as="p" className="text-xs text-white/70 font-sans leading-relaxed">
                                Join elite founders and marketing directors receiving private creative briefings and design insights.
                            </EditorialFadeRise>

                            <form onSubmit={handleSubscribe} className="relative">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your work email..."
                                    className="w-full px-4 py-3 pr-12 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white placeholder-white/40 focus:border-[#3CFF8F]/70 focus:outline-none focus:ring-1 focus:ring-[#3CFF8F]/50 transition-all"
                                    required
                                />
                                <button
                                    type="submit"
                                    className="absolute right-1.5 top-1.5 w-8 h-8 rounded-full bg-[#3CFF8F] text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(60,255,143,0.4)] cursor-pointer"
                                >
                                    <ArrowUpRight size={14} strokeWidth={2.5} />
                                </button>
                            </form>
                            {subscribed && (
                                <p className="text-[10px] font-mono text-[#3CFF8F] animate-fade-in">
                                    ✓ Frequency established. Welcome to the Nexus.
                                </p>
                            )}

                            {/* Social Grid */}
                            <div className="pt-2 flex flex-wrap gap-2.5">
                                {[
                                    { name: "Instagram", href: "https://www.instagram.com/coldune.studio/" },
                                    { name: "Twitter / X", href: "https://twitter.com" },
                                    { name: "LinkedIn", href: "https://linkedin.com" },
                                    { name: "YouTube", href: "https://youtube.com" }
                                ].map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#3CFF8F]/40 text-[10px] font-mono uppercase tracking-wider text-white/70 hover:text-[#3CFF8F] transition-all group"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#3CFF8F]/40 group-hover:bg-[#3CFF8F] shadow-[0_0_6px_#3CFF8F] transition-colors" />
                                        <SlotHoverText>{social.name}</SlotHoverText>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ─── BOTTOM SECTION: METADATA & STATUS BAR ─── */}
                <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-white/50 font-mono tracking-wider">
                    <div className="flex items-center gap-3">
                        <span className="text-white/80 font-bold">COLDUNE STUDIO</span>
                        <span>© 2026</span>
                        <span className="hidden sm:inline text-white/20">•</span>
                        <span className="hidden sm:inline">ALL RIGHTS RESERVED</span>
                    </div>

                    {/* Legal Triggers */}
                    <div className="flex items-center gap-6">
                        <button 
                            onClick={() => openLegal("privacy")}
                            className="hover:text-[#3CFF8F] transition-colors cursor-pointer uppercase"
                        >
                            <SlotHoverText>Privacy Protocol</SlotHoverText>
                        </button>
                        <span className="text-white/20">•</span>
                        <button 
                            onClick={() => openLegal("terms")}
                            className="hover:text-[#3CFF8F] transition-colors cursor-pointer uppercase"
                        >
                            <SlotHoverText>Terms of Engagement</SlotHoverText>
                        </button>
                    </div>
                </div>
            </div>

            {/* ─── MASSIVE EDGE-TO-EDGE TICKER MARQUEE ─── */}
            <div className="overflow-hidden select-none pointer-events-none w-full border-t border-white/5 py-4 bg-black/40">
                <div className="flex whitespace-nowrap">
                    <motion.div 
                        initial={{ x: 0 }}
                        animate={{ x: "-50%" }}
                        transition={{ 
                            duration: 30, 
                            repeat: Infinity, 
                            ease: "linear" 
                        }}
                        className="text-[13vw] sm:text-[11vw] font-universo font-black leading-[0.8] tracking-tight uppercase text-white/[0.04] hover:text-[#3CFF8F]/15 flex gap-12 pr-12 transition-colors duration-700"
                    >
                        <span>COLDUNE STUDIO</span>
                        <span className="font-sans text-[#3CFF8F]/30">•</span>
                        <span>WE ENGINEER DOMINANCE</span>
                        <span className="font-sans text-[#3CFF8F]/30">•</span>
                        <span>COLDUNE STUDIO</span>
                        <span className="font-sans text-[#3CFF8F]/30">•</span>
                        <span>WE ENGINEER DOMINANCE</span>
                        <span className="font-sans text-[#3CFF8F]/30">•</span>
                    </motion.div>
                </div>
            </div>
        </footer>
    );
}
