"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { SlotHoverText, MaskedLineReveal, EditorialFadeRise } from "@/components/ui/kinetic";

export default function CaseStudiesSelection() {
    const router = useRouter();
    const x = useMotionValue(0);
    const [isNavigating, setIsNavigating] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // 1. Navigation transforms (Hooks - MUST be at top level before any return)
    const leftScale = useTransform(x, [0, -140], [1, 1.05]);
    const rightScale = useTransform(x, [0, 140], [1, 1.05]);
    const leftOpacity = useTransform(x, [0, -100], [0.7, 1]);
    const rightOpacity = useTransform(x, [0, 100], [0.7, 1]);

    const handleBg = useTransform(x, [-100, 0, 100], [
        "rgba(60,255,143,0.35)", 
        "rgba(255,255,255,0.12)", 
        "rgba(60,255,143,0.35)"
    ]);

    const arrowLeftX = useTransform(x, [-100, -50, 0], [-6, -3, 0]);
    const arrowRightX = useTransform(x, [0, 50, 100], [0, 3, 6]);

    const handleDragEnd = () => {
        const currentPos = x.get();
        if (currentPos < -90) {
            setIsNavigating(true);
            router.push("/case-studies/bimbra-4x4");
        } else if (currentPos > 90) {
            setIsNavigating(true);
            router.push("/case-studies/arjun-fauzdarr");
        } else {
            x.set(0);
        }
    };

    if (!isMounted) {
        return <div className="min-h-screen w-full bg-[#020202]" />;
    }

    return (
        <main className="min-h-screen w-full flex flex-col justify-between items-center bg-[#020202] text-white relative selection:bg-[#3CFF8F] selection:text-black py-8 sm:py-12 px-6 sm:px-12">
            {/* Tactical Grid Background */}
            <div 
                className="absolute inset-0 z-0 opacity-15 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }} 
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#020202] via-[#020202]/90 to-[#020202] z-[5] pointer-events-none" />

            {/* Top Navigation Bar */}
            <header className="relative z-20 w-full max-w-6xl mx-auto flex items-center justify-between">
                <Link 
                    href="/"
                    className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#3CFF8F]/40 text-xs font-mono uppercase tracking-wider text-white/70 hover:text-[#3CFF8F] transition-all shadow-lg backdrop-blur-xl"
                >
                    <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                    <SlotHoverText>Back to Studio</SlotHoverText>
                </Link>

                <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase hidden sm:inline">
                    Flagship Transformations
                </span>
            </header>

            {/* Main Stage: Zero Overlapping, Crisp Editorial Hierarchy */}
            <div className="relative z-20 w-full max-w-5xl mx-auto my-auto py-8 sm:py-12 flex flex-col items-center">
                
                {/* Heading */}
                <div className="text-center mb-10 sm:mb-16">
                    <h1 
                        className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight leading-none"
                    >
                        <MaskedLineReveal triggerOnScroll={false} autoSplit={false} delay={0.1} className="inline-block">
                            <span className="font-universo font-black uppercase text-white">Slide to </span>
                        </MaskedLineReveal>
                        <span 
                            className="font-siestha normal-case text-[#3CFF8F] -rotate-[5deg] inline-block ml-2 sm:ml-4 drop-shadow-[0_4px_30px_rgba(60,255,143,0.45)]"
                            style={{ textShadow: "0 4px 30px rgba(60,255,143,0.45)" }}
                        >
                            Select
                        </span>
                    </h1>
                    <EditorialFadeRise triggerOnScroll={false} delay={0.2} as="p" className="text-xs sm:text-sm text-white/50 font-sans mt-4 max-w-md mx-auto">
                        Drag the selector or click directly to explore our flagship case studies.
                    </EditorialFadeRise>
                </div>

                {/* Two Distinct Destinations (Left: Bimbra 4x4, Right: Arjun Fauzdarr) */}
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-12">
                    
                    {/* Destination Left: Bimbra 4x4 */}
                    <Link href="/case-studies/bimbra-4x4" className="block">
                        <motion.div 
                            style={{ scale: leftScale, opacity: leftOpacity }}
                            className="group p-6 sm:p-8 rounded-3xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 hover:border-[#3CFF8F]/40 transition-all text-left flex flex-col justify-between min-h-[170px] sm:min-h-[190px] shadow-xl relative overflow-hidden backdrop-blur-xl"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-[10px] font-mono tracking-[0.25em] text-[#3CFF8F] uppercase font-bold">
                                    AUTOMOTIVE ENGINEERING
                                </span>
                                <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-[#3CFF8F] group-hover:text-black text-[#3CFF8F] flex items-center justify-center transition-all">
                                    <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
                                </div>
                            </div>
                            <div>
                                <h3 
                                    className="text-3xl sm:text-4xl md:text-5xl font-siestha normal-case text-[#3CFF8F] -rotate-[2deg] mb-2 leading-tight"
                                    style={{ textShadow: "0 4px 20px rgba(60,255,143,0.3)" }}
                                >
                                    Bimbra 4x4
                                </h3>
                                <p className="text-xs text-white/60 font-sans leading-relaxed">
                                    Engineering authority and custom off-road vehicle digital presence.
                                </p>
                            </div>
                        </motion.div>
                    </Link>

                    {/* Destination Right: Arjun Fauzdarr */}
                    <Link href="/case-studies/arjun-fauzdarr" className="block">
                        <motion.div 
                            style={{ scale: rightScale, opacity: rightOpacity }}
                            className="group p-6 sm:p-8 rounded-3xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 hover:border-[#3CFF8F]/40 transition-all text-left md:text-right flex flex-col justify-between min-h-[170px] sm:min-h-[190px] shadow-xl relative overflow-hidden backdrop-blur-xl"
                        >
                            <div className="flex items-center justify-between mb-4 md:flex-row-reverse">
                                <span className="text-[10px] font-mono tracking-[0.25em] text-[#3CFF8F] uppercase font-bold">
                                    CREATOR GROWTH CHANNEL
                                </span>
                                <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-[#3CFF8F] group-hover:text-black text-[#3CFF8F] flex items-center justify-center transition-all">
                                    <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                                </div>
                            </div>
                            <div>
                                <h3 
                                    className="text-3xl sm:text-4xl md:text-5xl font-siestha normal-case text-[#3CFF8F] -rotate-[2deg] mb-2 leading-tight"
                                    style={{ textShadow: "0 4px 20px rgba(60,255,143,0.3)" }}
                                >
                                    Arjun Fauzdarr
                                </h3>
                                <p className="text-xs text-white/60 font-sans leading-relaxed">
                                    Viral narrative architecture scaling high-retention creator presence.
                                </p>
                            </div>
                        </motion.div>
                    </Link>
                </div>

                {/* Glass Slider Track */}
                <div className="w-full max-w-xl mx-auto">
                    <div className="relative w-full h-[68px] sm:h-[78px] bg-white/[0.03] border border-white/15 rounded-full p-2 shadow-[0_0_60px_rgba(0,0,0,0.8)] flex items-center justify-between px-5 sm:px-6 backdrop-blur-xl">
                        
                        {/* Left Direction Cue */}
                        <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-wider text-[#3CFF8F] uppercase pointer-events-none opacity-70">
                            <ArrowLeft size={12} />
                            <span className="hidden sm:inline">Slide Left</span>
                        </div>

                        {/* Draggable Handle */}
                        <div className="relative flex-1 h-full flex items-center justify-center">
                            <motion.div
                                drag="x"
                                dragConstraints={{ left: -140, right: 140 }}
                                dragElastic={0.05}
                                dragMomentum={false}
                                onDragEnd={handleDragEnd}
                                style={{ x, backgroundColor: handleBg }}
                                className="w-[52px] h-[52px] sm:w-[62px] sm:h-[62px] rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing border border-white/40 shadow-[0_0_30px_rgba(60,255,143,0.25)] backdrop-blur-2xl z-50 transition-colors active:scale-95 duration-150"
                            >
                                <div className="flex items-center gap-2 text-[#3CFF8F]">
                                    <motion.div style={{ x: arrowLeftX }}>
                                        <ArrowLeft size={16} strokeWidth={2.5} />
                                    </motion.div>
                                    <div className="w-px h-3.5 bg-white/20" />
                                    <motion.div style={{ x: arrowRightX }}>
                                        <ArrowRight size={16} strokeWidth={2.5} />
                                    </motion.div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Right Direction Cue */}
                        <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-wider text-[#3CFF8F] uppercase pointer-events-none opacity-70">
                            <span className="hidden sm:inline">Slide Right</span>
                            <ArrowRight size={12} />
                        </div>
                    </div>
                </div>

            </div>

            {/* Bottom Status Metadata */}
            <footer className="relative z-20 w-full max-w-6xl mx-auto flex items-center justify-between text-[10px] font-mono text-white/30 tracking-widest uppercase">
                <span>COLDUNE STUDIO ARCHIVE</span>
                <span>DRAG OR TAP TO NAVIGATE</span>
            </footer>

            {/* Loading Cinematic Overlay */}
            {isNavigating && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 bg-[#020202] z-[100] flex flex-col items-center justify-center p-24"
                >
                    <div className="w-12 h-12 rounded-full border-2 border-white/10 border-t-[#3CFF8F] animate-spin mb-6" />
                    <h4 className="text-[#3CFF8F] font-mono text-[10px] tracking-[0.4em] font-bold uppercase animate-pulse">
                        Opening Case Study...
                    </h4>
                </motion.div>
            )}
        </main>
    );
}
