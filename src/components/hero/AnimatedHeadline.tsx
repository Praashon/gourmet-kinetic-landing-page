"use client";

import { motion } from "framer-motion";

interface AnimatedHeadlineProps {
    text: string;
    className?: string;
}

const charVariants = {
    hidden: {
        opacity: 0,
        y: 50,
        rotateX: -90,
    },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        rotateX: 0,
        transition: {
            delay: i * 0.04,
            duration: 0.6,
            type: "spring",
            stiffness: 100,
            damping: 12,
        },
    }),
};

export function AnimatedHeadline({ text, className = "" }: AnimatedHeadlineProps) {
    const words = text.split(" ");

    return (
        <motion.h1
            className={`font-kinetic text-6xl md:text-8xl lg:text-9xl font-bold leading-none tracking-tight ${className}`}
            initial="hidden"
            animate="visible"
            style={{ perspective: 1000 }}
        >
            {words.map((word, wordIndex) => (
                <span key={wordIndex} className="inline-block">
                    {word.split("").map((char, charIndex) => {
                        const globalIndex = words
                            .slice(0, wordIndex)
                            .reduce((acc, w) => acc + w.length, 0) + charIndex;

                        return (
                            <motion.span
                                key={charIndex}
                                className="inline-block origin-bottom"
                                custom={globalIndex}
                                variants={charVariants}
                                style={{
                                    fontWeight: 700,
                                    display: "inline-block",
                                }}
                                whileHover={{
                                    fontWeight: 900,
                                    scale: 1.05,
                                    textShadow: "0 0 20px rgba(212, 175, 55, 0.5)",
                                    transition: { duration: 0.2 },
                                }}
                            >
                                {char}
                            </motion.span>
                        );
                    })}
                    {wordIndex < words.length - 1 && <span className="inline-block w-[0.3em]">&nbsp;</span>}
                </span>
            ))}
        </motion.h1>
    );
}
