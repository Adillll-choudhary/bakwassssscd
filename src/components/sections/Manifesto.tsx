'use client';

import { motion, useMotionTemplate, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { MaskedLineReveal } from '../ui/kinetic';

const manifestoLines = [
    'WE ENGINEER',
    'DOMINANCE',
    'FOR BRANDS',
    'THAT REFUSE',
    'TO SETTLE',
    'FOR LESS',
];

function SweepLine({
    text,
    index,
    total,
    progress,
}: {
    text: string;
    index: number;
    total: number;
    progress: MotionValue<number>;
}) {
    const start = index / total;
    const end = (index + 1) / total;
    const fillPct = useTransform(progress, [start, end], [0, 100]);
    const backgroundImage = useMotionTemplate`linear-gradient(to bottom, #3CFF8F 0%, #3CFF8F ${fillPct}%, rgba(255,255,255,0.2) ${fillPct}%, rgba(255,255,255,0.2) 100%)`;

    return (
        <motion.span
            style={{
                backgroundImage,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
            }}
            className="font-universo font-black uppercase leading-[0.86] tracking-[-0.02em] text-[10.4vw] sm:text-[9.2vw] md:text-[7.8vw] lg:text-[7.4vw] whitespace-nowrap select-none inline-block"
        >
            {text}
        </motion.span>
    );
}

export default function Manifesto() {
    const sectionRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start 0.72', 'end 0.45'],
    });

    const parallax1 = useTransform(scrollYProgress, [0, 1], [30, -45]);
    const parallax2 = useTransform(scrollYProgress, [0, 1], [-20, 50]);
    const parallax3 = useTransform(scrollYProgress, [0, 1], [40, -35]);
    const parallax4 = useTransform(scrollYProgress, [0, 1], [-30, 40]);

    return (
        <section
            ref={sectionRef}
            id="manifesto"
            className="relative w-full bg-transparent py-28 sm:py-36 lg:py-44 overflow-hidden flex items-center justify-center"
        >
            <div className="relative w-full max-w-[1440px] mx-auto px-4 sm:px-8 flex items-center justify-center">
                {/* 1. Top-Left Landscape Photo — Intersects behind top-left of Line 1 */}
                <motion.div
                    style={{ y: parallax1 }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute -top-[8%] sm:-top-[6%] left-[3%] md:left-[6%] w-[36vw] sm:w-[28vw] md:w-[23vw] max-w-[330px] aspect-[16/10] z-0 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.75)] group pointer-events-auto"
                >
                    <img
                        src="/manifesto/luxury-pavilion.jpg"
                        alt="Architectural Studio Vision"
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                </motion.div>

                {/* 2. Mid-Right Landscape Photo — Beside & hugging Line 2–3 */}
                <motion.div
                    style={{ y: parallax2 }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-[25%] sm:top-[26%] right-[2%] md:right-[4%] w-[35vw] sm:w-[27vw] md:w-[22vw] max-w-[310px] aspect-[16/10] z-0 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.75)] group pointer-events-auto"
                >
                    <img
                        src="/manifesto/neon-portrait.jpg"
                        alt="Editorial Culture & Fashion Direction"
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                </motion.div>

                {/* 3. Lower-Left Landscape Photo — Overlaps left edge of muted Lines 4–5 */}
                <motion.div
                    style={{ y: parallax3 }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-[55%] sm:top-[54%] left-[2%] md:left-[4%] w-[36vw] sm:w-[28vw] md:w-[23vw] max-w-[325px] aspect-[16/10] z-20 overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.85)] group pointer-events-auto"
                >
                    <img
                        src="/manifesto/cyber-monolith.jpg"
                        alt="Spatial 3D Digital Environments"
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                </motion.div>

                {/* 4. Bottom-Right Landscape Photo — Overlaps bottom-right of Line 6 */}
                <motion.div
                    style={{ y: parallax4 }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute -bottom-[6%] sm:-bottom-[5%] right-[3%] md:right-[8%] w-[36vw] sm:w-[28vw] md:w-[24vw] max-w-[340px] aspect-[16/10] z-20 overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.85)] group pointer-events-auto"
                >
                    <img
                        src="/manifesto/laser-monolith.jpg"
                        alt="High-Contrast Architectural Monolith"
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                </motion.div>

                {/* Center Monumental Typography Stack */}
                <div className="relative z-10 flex flex-col items-center justify-center text-center pointer-events-none py-6 sm:py-10">
                    <MaskedLineReveal
                        autoSplit={false}
                        className="flex flex-col items-center justify-center gap-0.5 sm:gap-1"
                    >
                        {manifestoLines.map((line, idx) => (
                            <SweepLine
                                key={line}
                                text={line}
                                index={idx}
                                total={manifestoLines.length}
                                progress={scrollYProgress}
                            />
                        ))}
                    </MaskedLineReveal>
                </div>
            </div>
        </section>
    );
}
