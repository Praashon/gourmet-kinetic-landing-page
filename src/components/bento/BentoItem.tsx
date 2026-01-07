"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

interface BentoItemProps {
    image: string;
    title: string;
    description: string;
    index: number;
    className?: string;
}

const itemVariants = {
    hidden: (index: number) => {
        const directions = [
            { x: -200, y: -100, rotate: -15 },
            { x: 200, y: -50, rotate: 10 },
            { x: -150, y: 100, rotate: 5 },
            { x: 100, y: 150, rotate: -10 },
            { x: -50, y: -200, rotate: 8 },
            { x: 150, y: 50, rotate: -5 },
        ];
        const dir = directions[index % directions.length];
        return {
            opacity: 0,
            x: dir.x,
            y: dir.y,
            scale: 0.6,
            rotate: dir.rotate,
        };
    },
    visible: (index: number) => ({
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        rotate: 0,
        transition: {
            delay: index * 0.1,
            duration: 0.8,
            type: "spring",
            stiffness: 80,
            damping: 15,
        },
    }),
};

export function BentoItem({ image, title, description, index, className }: BentoItemProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            className={cn(
                "relative overflow-hidden cursor-pointer gpu-accelerated card-luxury",
                className
            )}
            custom={index}
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            layout
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            whileHover={{
                scale: 1.02,
                zIndex: 10,
            }}
            transition={{
                layout: { duration: 0.4, type: "spring", stiffness: 200, damping: 25 },
            }}
        >
            <motion.div
                className="absolute inset-0"
                animate={{
                    scale: isHovered ? 1.1 : 1,
                }}
                transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            >
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                />
            </motion.div>

            <div
                className="absolute inset-0"
                style={{
                    background: `
            linear-gradient(180deg, transparent 30%, rgba(10, 10, 11, 0.6) 70%, rgba(10, 10, 11, 0.95) 100%),
            linear-gradient(135deg, rgba(212, 175, 55, 0.05) 0%, transparent 50%)
          `,
                }}
            />

            <motion.div
                className="absolute inset-0"
                animate={{
                    opacity: isHovered ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                style={{
                    background: "radial-gradient(ellipse at center, rgba(212, 175, 55, 0.1) 0%, transparent 70%)",
                }}
            />

            <motion.div
                className="absolute bottom-0 left-0 right-0 p-6 md:p-8"
                animate={{
                    y: isHovered ? 0 : 10,
                }}
                transition={{ duration: 0.3 }}
            >
                <motion.h3
                    className="text-xl md:text-2xl font-bold text-white mb-2"
                    animate={{
                        fontWeight: isHovered ? 800 : 700,
                    }}
                    transition={{ duration: 0.2 }}
                >
                    {title}
                </motion.h3>
                <motion.p
                    className="text-white/60 text-sm leading-relaxed"
                    animate={{
                        opacity: isHovered ? 1 : 0.7,
                        y: isHovered ? 0 : 5,
                    }}
                    transition={{ duration: 0.3, delay: isHovered ? 0.1 : 0 }}
                >
                    {description}
                </motion.p>
            </motion.div>

            <motion.div
                className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center"
                animate={{
                    scale: isHovered ? 1 : 0,
                    opacity: isHovered ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                style={{
                    background: "linear-gradient(135deg, rgba(212, 175, 55, 0.3) 0%, rgba(124, 77, 58, 0.3) 100%)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(212, 175, 55, 0.3)",
                }}
            >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                        d="M4 12L12 4M12 4H6M12 4V10"
                        stroke="#D4AF37"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </motion.div>

            <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{
                    opacity: isHovered ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                style={{
                    boxShadow: "inset 0 0 60px rgba(212, 175, 55, 0.1)",
                }}
            />
        </motion.div>
    );
}
