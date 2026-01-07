"use client";

import { motion } from "framer-motion";
import { AnimatedHeadline } from "./AnimatedHeadline";
import { ParallaxImage } from "./ParallaxImage";
import { AmbientParticles } from "./AmbientParticles";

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
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-mesh">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: `
            radial-gradient(ellipse at 30% 20%, rgba(212, 175, 55, 0.08) 0%, transparent 40%),
            radial-gradient(ellipse at 70% 80%, rgba(124, 77, 58, 0.12) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(30, 30, 32, 0.3) 0%, transparent 80%)
          `,
                }}
            />

            <motion.div
                className="absolute inset-0 z-0"
                variants={clipPathVariants}
                initial="hidden"
                animate="visible"
            >
                <div
                    className="absolute inset-0"
                    style={{
                        background: "radial-gradient(ellipse at center, rgba(124, 77, 58, 0.2) 0%, transparent 60%)",
                    }}
                />
            </motion.div>

            <AmbientParticles />

            <motion.div
                className="container mx-auto px-6 md:px-12 relative z-10"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-screen py-24">
                    <div className="space-y-10">
                        <div>
                            <motion.span
                                className="inline-block text-glaze text-sm tracking-[0.4em] uppercase font-medium mb-6"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.6 }}
                            >
                                Fine Dining Reimagined
                            </motion.span>
                            <AnimatedHeadline
                                text="Taste the Future"
                                className="text-white heading-display"
                            />
                        </div>

                        <motion.p
                            className="text-xl md:text-2xl text-white/70 max-w-lg font-light leading-relaxed"
                            variants={subtitleVariants}
                        >
                            Where culinary innovation meets timeless tradition.
                            An experience crafted for those who seek the extraordinary.
                        </motion.p>

                        <motion.div
                            className="flex flex-wrap gap-4 pt-4"
                            variants={subtitleVariants}
                        >
                            <motion.button
                                className="btn-secondary text-lg"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span className="relative z-10">Explore Menu</span>
                            </motion.button>
                            <motion.button
                                className="btn-primary text-lg animate-pulse-glow"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span className="relative z-10">Reserve Now</span>
                            </motion.button>
                        </motion.div>
                    </div>

                    <motion.div
                        className="relative h-[500px] md:h-[600px] lg:h-[700px]"
                        variants={clipPathVariants}
                    >
                        <div
                            className="absolute -inset-4 rounded-spatial opacity-50 blur-3xl"
                            style={{
                                background: "radial-gradient(ellipse at center, rgba(212, 175, 55, 0.3) 0%, rgba(124, 77, 58, 0.2) 50%, transparent 70%)",
                            }}
                        />
                        <ParallaxImage
                            src="/hero-dish.jpg"
                            alt="Signature dish"
                            className="w-full h-full"
                        />
                    </motion.div>
                </div>

                <motion.div
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
                    variants={scrollIndicatorVariants}
                    initial="hidden"
                    animate={["visible", "bounce"]}
                >
                    <span className="text-white/50 text-xs tracking-[0.3em] uppercase font-medium">Discover</span>
                    <div className="w-px h-8 bg-gradient-to-b from-glaze to-transparent" />
                </motion.div>
            </motion.div>
        </section>
    );
}
