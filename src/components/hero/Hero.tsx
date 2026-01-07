"use client";

import { motion } from "framer-motion";
import { AnimatedHeadline } from "./AnimatedHeadline";
import { ParallaxImage } from "./ParallaxImage";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.3,
        },
    },
};

const clipPathVariants = {
    hidden: {
        clipPath: "circle(0% at 50% 50%)",
        opacity: 0,
    },
    visible: {
        clipPath: "circle(100% at 50% 50%)",
        opacity: 1,
        transition: {
            clipPath: {
                duration: 1.5,
                ease: [0.34, 1.56, 0.64, 1],
            },
            opacity: {
                duration: 0.5,
            },
        },
    },
};

const subtitleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            delay: 1.2,
            ease: [0.34, 1.56, 0.64, 1],
        },
    },
};

const scrollIndicatorVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            delay: 2,
        },
    },
    bounce: {
        y: [0, 10, 0],
        transition: {
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
        },
    },
};

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-obsidian">
            <motion.div
                className="absolute inset-0 z-0"
                variants={clipPathVariants}
                initial="hidden"
                animate="visible"
            >
                <div
                    className="absolute inset-0"
                    style={{
                        background: "radial-gradient(ellipse at center, rgba(124, 77, 58, 0.15) 0%, transparent 60%)",
                    }}
                />
            </motion.div>

            <motion.div
                className="container mx-auto px-6 md:px-12 relative z-10"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-24">
                    <div className="space-y-8">
                        <AnimatedHeadline
                            text="Taste the Future"
                            className="text-white"
                        />

                        <motion.p
                            className="text-xl md:text-2xl text-white/60 max-w-lg font-light leading-relaxed"
                            variants={subtitleVariants}
                        >
                            Where culinary innovation meets timeless tradition.
                            An experience crafted for those who seek the extraordinary.
                        </motion.p>

                        <motion.div
                            className="flex gap-4 pt-4"
                            variants={subtitleVariants}
                        >
                            <motion.button
                                className="glass-panel-sm px-8 py-4 text-glaze font-medium text-lg"
                                whileHover={{
                                    scale: 1.02,
                                    borderColor: "rgba(212, 175, 55, 0.3)",
                                }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Explore Menu
                            </motion.button>
                            <motion.button
                                className="px-8 py-4 bg-glaze text-obsidian font-semibold text-lg rounded-spatial-sm"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                style={{ borderRadius: "1.25rem" }}
                            >
                                Reserve Now
                            </motion.button>
                        </motion.div>
                    </div>

                    <motion.div
                        className="relative h-[500px] md:h-[600px] lg:h-[700px]"
                        variants={clipPathVariants}
                    >
                        <ParallaxImage
                            src="/hero-dish.jpg"
                            alt="Signature dish"
                            className="w-full h-full"
                        />
                    </motion.div>
                </div>

                <motion.div
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                    variants={scrollIndicatorVariants}
                    initial="hidden"
                    animate={["visible", "bounce"]}
                >
                    <span className="text-white/40 text-sm tracking-widest uppercase">Scroll</span>
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="text-glaze"
                    >
                        <path
                            d="M12 5v14M5 12l7 7 7-7"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </motion.div>
            </motion.div>
        </section>
    );
}
