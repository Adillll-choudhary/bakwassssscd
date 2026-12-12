"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { SlotHoverText, MaskedLineReveal, EditorialFadeRise } from "../ui/kinetic";

const caseStudies = [
    {
        id: "bimbra-4x4",
        title: "Bimbra 4x4",
        category: "Automotive Presence",
        description: "Engineering a premium automotive presence through high-impact digital experiences. We transformed product visuals into a trust-building performance engine.",
        link: "/case-studies/bimbra-4x4",
        image: "/case-studies/bimbra/b-2.webp",
        color: "from-white/10 to-white/5",
        accent: "text-[#3CFF8F]"
    },
    {
        id: "arjun-fauzdarr",
        title: "Arjun Fauzdarr",
        category: "Personal Brand & Media",
        description: "From raw content to 18M+ views. We engineered a personal brand narrative that focuses on high-retention storytelling and authoritative presence.",
        link: "/case-studies/arjun-fauzdarr",
        image: "/case-studies/arjun/reel-4.webp",
        color: "from-[#3CFF8F]/20 to-[#3CFF8F]/5",
        accent: "text-[#3CFF8F]"
    }
];

export default function CaseStudies() {
    const sectionRef = useRef<HTMLElement>(null);
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    return (
        <section id="case-studies" ref={sectionRef} className="relative w-full bg-transparent py-32 md:py-60 overflow-hidden group/section">
            {mounted && (
                <>
                    {/* Cinematic Mouse Spotlight */}
                    <div className="absolute inset-0 pointer-events-none opacity-0 group-hover/section:opacity-100 transition-opacity duration-1000 z-0"
                        style={{
                            background: `radial-gradient(1200px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(60, 255, 143, 0.03), transparent 80%)`
                        }}
                    />

                    {/* Artistic Background Elements */}
                    <div className="absolute top-[10%] left-[-10%] w-[60%] h-[60%] bg-[#3CFF8F]/5 blur-[150px] rounded-full pointer-events-none animate-pulse" />
                    <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")', backgroundSize: '100px 100px' }} />

                    <div 
                        className="container mx-auto px-6 relative z-10"
                        onMouseMove={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            const x = e.clientX - rect.left;
                            const y = e.clientY - rect.top;
                            e.currentTarget.parentElement?.style.setProperty('--mouse-x', `${x}px`);
                            e.currentTarget.parentElement?.style.setProperty('--mouse-y', `${y}px`);
                        }}
                    >
                        <div className="flex flex-col mb-32 md:mb-48 w-full">
                            <div className="flex flex-col lg:flex-row gap-12 items-end justify-between w-full">
                                <div
                                    className="relative z-20 flex flex-col items-start mb-8 gap-0 whitespace-nowrap -ml-10 md:-ml-24 lg:-ml-48"
                                >
                                    <MaskedLineReveal autoSplit={false}>
                                        <span className="text-[11vw] md:text-[8rem] lg:text-[11rem] font-universo font-black uppercase text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] inline-block leading-[0.8]">
                                            The Stories Of
                                        </span>
                                        <div className="flex items-end justify-start gap-4 md:gap-8 mt-2">
                                            <span className="text-[11vw] md:text-[8rem] lg:text-[11rem] font-universo font-black uppercase text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] inline-block leading-[0.8]">
                                                Brands We
                                            </span>
                                        </div>
                                        <div className="flex items-end justify-start gap-4 md:gap-8 mt-2">
                                            <span className="text-[11vw] md:text-[8rem] lg:text-[11rem] font-universo font-black uppercase text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] inline-block leading-[0.8]">
                                                Helped Turn
                                            </span>
                                        </div>
                                    </MaskedLineReveal>
                                    <div className="flex items-end justify-start gap-4 md:gap-8 mt-2">
                                        <MaskedLineReveal autoSplit={false} delay={0.24} className="inline-block">
                                            <span className="text-[11vw] md:text-[8rem] lg:text-[11rem] font-universo font-black uppercase text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] inline-block leading-[0.8]">
                                                Into
                                            </span>
                                        </MaskedLineReveal>
                                        <span className="text-[12vw] md:text-[6rem] lg:text-[7rem] font-siestha normal-case text-[#3CFF8F] -rotate-[8deg] inline-block px-4 py-4 -mx-4 -my-4 leading-none md:-translate-y-4 tracking-tighter" style={{ textShadow: "0 4px 30px rgba(60,255,143,0.4)" }}>
                                            Something Bigger
                                        </span>
                                    </div>
                                </div>
                                
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
                            {caseStudies.map((study, index) => (
                                <ProjectCard key={study.id} study={study} index={index} />
                            ))}
                        </div>

                    </div>
                </>
            )}
        </section>
    );
}

function ProjectCard({ study, index }: { study: any, index: number }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, index % 2 === 0 ? -50 : 50]);
    const rotate = useTransform(scrollYProgress, [0, 1], [0, index % 2 === 0 ? 2 : -2]);

    return (
        <motion.div
            ref={cardRef}
            style={{ y, rotateZ: rotate }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="group block relative"
        >
            <Link href={study.link} className="block relative h-full w-full overflow-hidden rounded-[2.5rem] md:rounded-[4rem] bg-[#0A0A0A] border border-white/5 hover:border-[#3CFF8F]/50 transition-all duration-1000 aspect-[4/5] shadow-2xl">
                {/* Background Image with sophisticated zoom */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-transparent to-transparent z-10 transition-opacity duration-1000 group-hover:opacity-40" />
                    <img 
                        src={study.image} 
                        alt={study.title} 
                        className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110 opacity-70 group-hover:opacity-100 grayscale-[30%] group-hover:grayscale-0"
                        loading="lazy"
                    />
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 z-20 p-8 sm:p-10 md:p-14 flex flex-col justify-end bg-gradient-to-t from-[#020202] via-[#020202]/60 to-transparent">
                    {/* Category */}
                    <div className="mb-3">
                        <span className="font-mono text-[10px] md:text-xs tracking-[0.25em] uppercase text-white/60 font-bold">
                            {study.category}
                        </span>
                    </div>

                    {/* Signature Script Title */}
                    <h3 
                        className="text-4xl sm:text-5xl md:text-6xl font-siestha normal-case text-[#3CFF8F] mb-4 -rotate-[2deg] tracking-tight leading-none drop-shadow-[0_4px_25px_rgba(60,255,143,0.35)] transition-transform duration-500 group-hover:scale-105 origin-left inline-block"
                        style={{ textShadow: "0 4px 30px rgba(60,255,143,0.4)" }}
                    >
                        {study.title}
                    </h3>
                    
                    {/* Description - always visible, beautifully styled */}
                    <EditorialFadeRise as="p" className="text-white/80 text-xs sm:text-sm md:text-base font-sans font-normal leading-relaxed mb-8 max-w-md group-hover:text-white transition-colors duration-500">
                        {study.description}
                    </EditorialFadeRise>
                    
                    {/* High-Impact CTA Button */}
                    <div className="flex items-center gap-4 group/btn">
                        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#3CFF8F] text-black flex items-center justify-center shadow-[0_0_25px_rgba(60,255,143,0.4)] group-hover:shadow-[0_0_40px_rgba(60,255,143,0.8)] group-hover:scale-110 transition-all duration-500">
                            <ArrowUpRight size={22} strokeWidth={2.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                        <span className="font-universo font-black text-xs md:text-sm uppercase tracking-[0.25em] text-white group-hover:text-[#3CFF8F] transition-colors duration-300">
                            <SlotHoverText>Launch Project</SlotHoverText>
                        </span>
                    </div>
                </div>

                {/* Glass Glare Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none z-30"
                    style={{
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%, rgba(255,255,255,0.02) 100%)'
                    }}
                />
            </Link>
        </motion.div>
    );
}
