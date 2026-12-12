"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Star, ArrowLeft, ArrowRight, Quote } from "lucide-react";
import {
    MaskedLineReveal,
    EditorialFadeRise,
    RollingIndexCounter,
    HoverRosterGroup,
    HoverRosterItem,
    HoverRosterTitle,
} from "../ui/kinetic";

// Curated Client Testimonials
const testimonials = [
    {
        id: 1,
        brand: "Wonderhill",
        industry: "British University",
        location: "United Kingdom",
        role: "Admissions & Global Strategy",
        outcome: "+180% Prospective Reach",
        rating: 5,
        text: "Coldune Studio helped us modernize our university recruitment campaign. The cinematic storytelling reached thousands of prospective students and truly elevated our academic brand worldwide.",
    },
    {
        id: 2,
        brand: "Faiqa",
        industry: "Luxury Fashion Boutique",
        location: "Mumbai",
        role: "Creative Direction & Launch",
        outcome: "+220% Campaign Engagement",
        rating: 5,
        text: "The creative team's vision for our latest collection campaign was nothing short of extraordinary. They do not just produce content; they construct an emotional narrative that truly commands attention.",
    },
    {
        id: 3,
        brand: "Hotchix Kitchen",
        industry: "Culinary Chain",
        location: "Greater Noida",
        role: "Visual Identity & Social Expansion",
        outcome: "5th Branch Launch Record",
        rating: 5,
        text: "Coldune Studio's visual direction and launch strategy powered the expansion of our 5th location seamlessly. The engagement across our digital touchpoints achieved an all-time record.",
    },
    {
        id: 4,
        brand: "The Ideal Restaurant",
        industry: "Premium Dining",
        location: "New York",
        role: "Seasonal Campaign Production",
        outcome: "Viral Campaign & Full Bookings",
        rating: 5,
        text: "Exceptional precision and unmatched artistic direction. The campaign film Coldune produced for our flagship dining experience achieved viral organic reach across every platform.",
    },
    {
        id: 5,
        brand: "GrowthLabs",
        industry: "Digital Venture Engine",
        location: "London",
        role: "Brand Architecture & Platform",
        outcome: "3.4x Pipeline Velocity",
        rating: 5,
        text: "Coldune Studio bridges commercial strategy and world-class craft effortlessly. Their design discipline and execution delivered tangible returns far beyond our highest projections.",
    },
];

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

    const scrollToIndex = (index: number) => {
        const card = cardRefs.current[index];
        if (card && scrollRef.current) {
            scrollRef.current.scrollTo({
                left: card.offsetLeft - (scrollRef.current.offsetWidth / 2) + (card.offsetWidth / 2),
                behavior: "smooth"
            });
            setCurrentIndex(index);
        }
    };

    const scrollPrev = () => {
        const prevIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
        scrollToIndex(prevIndex);
    };

    const scrollNext = () => {
        const nextIndex = (currentIndex + 1) % testimonials.length;
        scrollToIndex(nextIndex);
    };

    // Auto-scroll testimonials when not hovered
    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            const nextIndex = (currentIndex + 1) % testimonials.length;
            scrollToIndex(nextIndex);
        }, 5500);

        return () => clearInterval(interval);
    }, [currentIndex, isPaused]);

    return (
        <section id="testimonials" className="relative py-24 md:py-36 bg-transparent overflow-hidden">
            {/* Atmospheric Ambient Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] bg-[#3CFF8F]/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#3CFF8F]/5 rounded-full blur-[140px]" />
            </div>

            {/* Ghost Background Typo */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.015] select-none pointer-events-none">
                <h2 className="text-[25vw] font-serif font-black tracking-tighter uppercase leading-none">
                    Trusted
                </h2>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
                    
                    {/* Left: Content & Studio Performance */}
                    <div className="w-full lg:w-[42%] space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            {/* Pill Tag */}
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md mb-6">
                                <span className="w-2 h-2 rounded-full bg-[#3CFF8F] animate-pulse shadow-[0_0_8px_#3CFF8F]" />
                                <span className="text-xs uppercase tracking-[0.2em] text-white/70 font-mono">Client Endorsements</span>
                            </div>

                            {/* Main Heading with Elegant Inline Serif */}
                            <h2 className="text-4xl sm:text-5xl lg:text-[4.25rem] font-universo font-black uppercase leading-[0.92] tracking-tighter text-white mb-6">
                                <MaskedLineReveal autoSplit={false}>
                                    <span>TURNING BRANDS</span>
                                    <span>
                                        INTO <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#3CFF8F] via-[#A8BEA4] to-[#3CFF8F] drop-shadow-[0_0_20px_rgba(60,255,143,0.35)]">Classics.</span>
                                    </span>
                                </MaskedLineReveal>
                            </h2>

                            <EditorialFadeRise as="p" delay={0.12} className="text-base sm:text-lg text-white/60 leading-relaxed font-sans font-light max-w-md">
                                We partner with visionary founders and global institutions to build enduring visual identities, cinematic stories, and high-growth digital platforms.
                            </EditorialFadeRise>
                        </motion.div>

                        {/* High-Impact Performance Bento Card */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="bg-[#0B0D11]/80 backdrop-blur-2xl border border-white/10 hover:border-[#3CFF8F]/30 shadow-[0_20px_50px_rgba(0,0,0,0.7)] hover:shadow-[0_20px_50px_rgba(60,255,143,0.1)] rounded-[2rem] p-6 md:p-8 transition-all duration-500 relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 w-44 h-44 bg-[#3CFF8F]/10 rounded-full blur-3xl pointer-events-none group-hover:bg-[#3CFF8F]/15 transition-all duration-500" />
                            
                            <div className="relative z-10 space-y-6">
                                {/* Overall Rating Bar */}
                                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                                    <div>
                                        <div className="flex gap-1 mb-1.5">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="w-4 h-4 fill-[#3CFF8F] text-[#3CFF8F] drop-shadow-[0_0_8px_rgba(60,255,143,0.5)]" />
                                            ))}
                                        </div>
                                        <p className="text-[11px] font-mono uppercase tracking-wider text-white/50">Overall Studio Rating</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-3xl font-universo font-black text-white tracking-tight">
                                            <RollingIndexCounter value="5.0" />
                                        </span>
                                        <span className="text-xs text-white/40 font-mono"> / 5.0</span>
                                    </div>
                                </div>

                                {/* Integrated 3-Stat Grid */}
                                <HoverRosterGroup className="grid grid-cols-3 gap-3 pt-1">
                                    <HoverRosterItem id="lead" className="space-y-1 cursor-default">
                                        <HoverRosterTitle shiftPx={6} className="text-2xl lg:text-3xl font-universo font-black text-[#3CFF8F] tracking-tight">
                                            <RollingIndexCounter value="250" />%+
                                        </HoverRosterTitle>
                                        <div className="text-[10px] uppercase tracking-wider text-white/50 font-medium">
                                            Lead Growth
                                        </div>
                                    </HoverRosterItem>
                                    <HoverRosterItem id="retention" className="space-y-1 border-x border-white/10 px-3 cursor-default">
                                        <HoverRosterTitle shiftPx={6} className="text-2xl lg:text-3xl font-universo font-black text-[#3CFF8F] tracking-tight">
                                            <RollingIndexCounter value="98" delay={0.08} />%
                                        </HoverRosterTitle>
                                        <div className="text-[10px] uppercase tracking-wider text-white/50 font-medium">
                                            Retention
                                        </div>
                                    </HoverRosterItem>
                                    <HoverRosterItem id="engagement" className="space-y-1 pl-1 cursor-default">
                                        <HoverRosterTitle shiftPx={6} className="text-2xl lg:text-3xl font-universo font-black text-[#3CFF8F] tracking-tight">
                                            <RollingIndexCounter value="340" delay={0.16} />%+
                                        </HoverRosterTitle>
                                        <div className="text-[10px] uppercase tracking-wider text-white/50 font-medium">
                                            Engagement
                                        </div>
                                    </HoverRosterItem>
                                </HoverRosterGroup>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right: Modern Testimonial Cards Showcase */}
                    <div className="w-full lg:w-[58%] relative">
                        <div
                            ref={scrollRef}
                            onMouseEnter={() => setIsPaused(true)}
                            onMouseLeave={() => setIsPaused(false)}
                            className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory px-1 py-4"
                        >
                            {testimonials.map((test, i) => (
                                <motion.div
                                    key={test.id}
                                    ref={el => { cardRefs.current[i] = el; }}
                                    className="flex-shrink-0 w-[85vw] sm:w-[420px] lg:w-[440px] snap-center"
                                    whileHover={{ y: -6 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="relative h-[430px] p-8 md:p-9 rounded-[2.5rem] bg-[#0A0C10]/85 backdrop-blur-2xl border border-white/10 shadow-[0_20px_45px_rgba(0,0,0,0.85)] flex flex-col justify-between group transition-all duration-500 hover:border-[#3CFF8F]/40 hover:bg-[#0E1217] hover:shadow-[0_20px_50px_rgba(60,255,143,0.12)] overflow-hidden">
                                        {/* Subtle top edge glow */}
                                        <div className="absolute top-0 right-0 w-56 h-56 bg-[#3CFF8F]/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-[#3CFF8F]/20 transition-all duration-500" />
                                        
                                        {/* Top Bar: Quote Icon & Outcome Badge */}
                                        <div className="relative z-10 flex items-center justify-between">
                                            <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#3CFF8F] group-hover:border-[#3CFF8F]/30 transition-colors">
                                                <Quote className="w-5 h-5 rotate-180" />
                                            </div>
                                            <div className="px-3.5 py-1 rounded-full bg-[#3CFF8F]/10 border border-[#3CFF8F]/25 text-[#3CFF8F] text-[11px] font-mono tracking-wider font-medium">
                                                {test.outcome}
                                            </div>
                                        </div>

                                        {/* Middle: Clean Editorial Quote */}
                                        <div className="relative z-10 my-auto py-3">
                                            <p className="text-base sm:text-lg md:text-xl font-sans text-white/90 leading-relaxed font-light line-clamp-4 group-hover:text-white transition-colors">
                                                "{test.text}"
                                            </p>
                                        </div>

                                        {/* Bottom: Client Profile & Verified Rating */}
                                        <div className="relative z-10 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                                            <div className="flex items-center gap-3.5 min-w-0">
                                                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 flex items-center justify-center font-universo font-black text-white text-base group-hover:border-[#3CFF8F]/40 group-hover:text-[#3CFF8F] transition-all shrink-0">
                                                    {test.brand.charAt(0)}
                                                </div>
                                                <div className="min-w-0">
                                                    <h4 className="text-base font-bold text-white tracking-tight font-sans truncate">
                                                        {test.brand}
                                                    </h4>
                                                    <p className="text-xs text-white/50 font-sans truncate">
                                                        {test.role} • {test.location}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-1 shrink-0">
                                                <div className="flex gap-1">
                                                    {[...Array(test.rating)].map((_, starIndex) => (
                                                        <Star key={starIndex} className="w-3.5 h-3.5 fill-[#3CFF8F] text-[#3CFF8F] drop-shadow-[0_0_6px_rgba(60,255,143,0.5)]" />
                                                    ))}
                                                </div>
                                                <span className="text-[10px] font-mono uppercase tracking-wider text-white/40">Verified Review</span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Interactive Navigation Controls */}
                        <div className="flex items-center justify-between mt-8 px-2">
                            {/* Slide Indicator Pills */}
                            <div className="flex items-center gap-2">
                                {testimonials.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => scrollToIndex(i)}
                                        className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                                            i === currentIndex
                                                ? "w-10 bg-[#3CFF8F] shadow-[0_0_12px_rgba(60,255,143,0.6)]"
                                                : "w-2 bg-white/20 hover:bg-white/40"
                                        }`}
                                        aria-label={`Go to slide ${i + 1}`}
                                    />
                                ))}
                            </div>

                            {/* Arrow Controls */}
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={scrollPrev}
                                    className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.04] hover:bg-[#3CFF8F]/15 hover:border-[#3CFF8F]/40 text-white hover:text-[#3CFF8F] flex items-center justify-center transition-all cursor-pointer shadow-lg active:scale-95"
                                    aria-label="Previous testimonial"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={scrollNext}
                                    className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.04] hover:bg-[#3CFF8F]/15 hover:border-[#3CFF8F]/40 text-white hover:text-[#3CFF8F] flex items-center justify-center transition-all cursor-pointer shadow-lg active:scale-95"
                                    aria-label="Next testimonial"
                                >
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
