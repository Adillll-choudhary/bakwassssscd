"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function BackToTop() {
    const pathname = usePathname();
    const isStamply = pathname?.startsWith("/stamply") ?? false;
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 500) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0, y: 20 }}
                    onClick={scrollToTop}
                    className={`fixed right-4 sm:right-8 z-40 p-3 sm:p-4 rounded-full bg-[#3CFF8F] text-black shadow-[0_0_25px_rgba(60,255,143,0.45)] hover:shadow-[0_0_40px_rgba(60,255,143,0.8)] transition-all hover:scale-110 active:scale-95 group cursor-pointer ${
                        isStamply ? "bottom-20 sm:bottom-8" : "bottom-5 sm:bottom-8"
                    }`}
                >
                    <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5] group-hover:-translate-y-1 transition-transform" />
                </motion.button>
            )}
        </AnimatePresence>
    );
}
