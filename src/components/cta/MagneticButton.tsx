"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

interface MagneticButtonProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
}

export function MagneticButton({ children, className = "", onClick }: MagneticButtonProps) {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [isHovered, setIsHovered] = useState(false);
    const [isClicked, setIsClicked] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { stiffness: 150, damping: 15, mass: 0.1 };
    const x = useSpring(mouseX, springConfig);
    const y = useSpring(mouseY, springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!buttonRef.current) return;

        const rect = buttonRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;
        const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

        const attractionRadius = 100;
        if (distance < attractionRadius) {
            const strength = 1 - distance / attractionRadius;
            mouseX.set(distanceX * strength * 0.4);
            mouseY.set(distanceY * strength * 0.4);
        }
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
        setIsHovered(false);
    };

    const handleClick = () => {
        setIsClicked(true);
        setTimeout(() => {
            onClick?.();
        }, 600);
    };

    return (
        <>
            <motion.button
                ref={buttonRef}
                className={`relative overflow-hidden gpu-accelerated rounded-spatial ${className}`}
                style={{
                    x,
                    y,
                    background: "linear-gradient(135deg, rgba(212, 175, 55, 0.2) 0%, rgba(124, 77, 58, 0.2) 100%)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(212, 175, 55, 0.3)",
                    color: "#fff",
                    boxShadow: isHovered
                        ? "0 0 40px rgba(212, 175, 55, 0.2), inset 0 0 20px rgba(212, 175, 55, 0.1)"
                        : "0 0 20px rgba(212, 175, 55, 0.1), inset 0 0 10px rgba(212, 175, 55, 0.05)",
                    transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={handleMouseLeave}
                onClick={handleClick}
                whileTap={{ scale: 0.96 }}
                whileHover={{ scale: 1.02 }}
            >
                <motion.div
                    className="absolute inset-0"
                    style={{
                        background: "linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, transparent 50%)",
                    }}
                />

                <motion.span
                    className="relative z-10 block font-bold"
                    animate={{
                        x: isHovered ? mouseX.get() * 0.1 : 0,
                        y: isHovered ? mouseY.get() * 0.1 : 0,
                    }}
                >
                    {children}
                </motion.span>

                <motion.div
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{
                        opacity: isHovered ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    style={{
                        background: "linear-gradient(135deg, #E5C85A 0%, #D4AF37 50%, #9B6B52 100%)",
                    }}
                />

                <AnimatePresence>
                    {isClicked && (
                        <motion.div
                            className="absolute inset-0"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 2, opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                            style={{
                                background: "#D4AF37",
                                borderRadius: "50%",
                                transformOrigin: "center",
                            }}
                        />
                    )}
                </AnimatePresence>
            </motion.button>

            <AnimatePresence>
                {isClicked && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center"
                        initial={{ clipPath: "circle(0% at 50% 50%)" }}
                        animate={{ clipPath: "circle(150% at 50% 50%)" }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
                        style={{
                            background: "linear-gradient(135deg, #D4AF37 0%, #9B6B52 100%)",
                        }}
                    >
                        <motion.div
                            className="text-center"
                            style={{ color: "#0A0A0B" }}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                        >
                            <svg
                                className="w-20 h-20 mx-auto mb-6"
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <motion.path
                                    d="M5 12l5 5L20 7"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ delay: 0.6, duration: 0.5 }}
                                />
                            </svg>
                            <h3 className="text-3xl md:text-4xl font-bold mb-2">
                                Reservation Confirmed
                            </h3>
                            <p className="opacity-70 text-lg">
                                We look forward to welcoming you
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
