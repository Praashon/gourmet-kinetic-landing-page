"use client";

import { motion } from "framer-motion";
import { BentoItem } from "./BentoItem";

const ingredients = [
    {
        image: "/ingredients/truffle.jpg",
        title: "Black Truffle",
        description: "Sourced from the hills of Perigord, aged to perfection.",
    },
    {
        image: "/ingredients/wagyu.jpg",
        title: "A5 Wagyu",
        description: "Japanese excellence, marbled with precision.",
    },
    {
        image: "/ingredients/saffron.jpg",
        title: "Persian Saffron",
        description: "Hand-picked threads of golden luxury.",
    },
    {
        image: "/ingredients/olive-oil.jpg",
        title: "First Press Olive Oil",
        description: "Cold-pressed from ancient Andalusian groves.",
    },
    {
        image: "/ingredients/caviar.jpg",
        title: "Beluga Caviar",
        description: "Caspian Sea treasures, delicately cured.",
    },
    {
        image: "/ingredients/vanilla.jpg",
        title: "Tahitian Vanilla",
        description: "Aromatic pods from volcanic soils.",
    },
];

export function BentoGrid() {
    return (
        <section className="relative py-16 sm:py-20 md:py-24 lg:py-32 xl:py-40 overflow-hidden">
            <div
                className="absolute inset-0"
                style={{
                    background: `
            radial-gradient(ellipse at 20% 30%, rgba(124, 77, 58, 0.15) 0%, transparent 40%),
            radial-gradient(ellipse at 80% 70%, rgba(212, 175, 55, 0.08) 0%, transparent 40%),
            linear-gradient(180deg, #0A0A0B 0%, #0d0d0e 50%, #0A0A0B 100%)
          `,
                }}
            />

            <div className="relative z-10 w-full flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12">
                <motion.div
                    className="mb-12 sm:mb-16 md:mb-20 lg:mb-24 text-center w-full max-w-5xl"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Floating badge with glow */}
                    <motion.div
                        className="inline-flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6 md:mb-8"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    >
                        <span className="h-px w-4 sm:w-6 md:w-8 bg-gradient-to-r from-transparent to-amber-500/80" />
                        <span
                            className="text-amber-400/90 text-[0.6rem] sm:text-xs tracking-[0.3em] sm:tracking-[0.5em] uppercase font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-amber-500/20 backdrop-blur-sm"
                            style={{
                                background: "linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(124, 77, 58, 0.1) 100%)",
                                boxShadow: "0 0 20px rgba(212, 175, 55, 0.1), inset 0 1px 0 rgba(255,255,255,0.05)",
                            }}
                        >
                            Curated Selection
                        </span>
                        <span className="h-px w-4 sm:w-6 md:w-8 bg-gradient-to-l from-transparent to-amber-500/80" />
                    </motion.div>

                    {/* Main heading with dramatic styling */}
                    <motion.h2
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-bold text-white mb-4 sm:mb-6 md:mb-8 leading-[1.1] sm:leading-[1] md:leading-[0.95] lg:leading-[0.9] px-4 sm:px-0"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        <span className="block text-white/90">Ingredients as</span>
                        <motion.span
                            className="block mt-1 sm:mt-2"
                            style={{
                                background: "linear-gradient(135deg, #D4AF37 0%, #F5D77A 40%, #D4AF37 60%, #8B6914 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                filter: "drop-shadow(0 0 30px rgba(212, 175, 55, 0.3))",
                            }}
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            Art
                        </motion.span>
                    </motion.h2>

                    {/* Elegant divider */}
                    <motion.div
                        className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-6 md:mb-8"
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                    >
                        <span className="h-px w-8 sm:w-12 md:w-16 bg-gradient-to-r from-transparent via-amber-500/50 to-amber-500/80" />
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-500/60 shadow-[0_0_8px_rgba(212,175,55,0.5)] sm:shadow-[0_0_12px_rgba(212,175,55,0.6)]" />
                        <span className="h-px w-8 sm:w-12 md:w-16 bg-gradient-to-l from-transparent via-amber-500/50 to-amber-500/80" />
                    </motion.div>

                    {/* Description with better typography */}
                    <motion.p
                        className="text-white/60 text-sm sm:text-base md:text-lg lg:text-xl max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto leading-relaxed font-light tracking-wide px-4 sm:px-0"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 }}
                    >
                        Each element <span className="text-amber-400/80 font-normal">carefully chosen</span> from the finest sources around the world.
                        <br className="hidden sm:block" />
                        <span className="text-white/40 text-xs sm:text-sm md:text-base mt-1 sm:mt-2 block">Sourced with integrity. Prepared with passion.</span>
                    </motion.p>
                </motion.div>

                <div className="section-divider mb-8 sm:mb-12 md:mb-16" />

                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mx-auto w-full max-w-[95vw] sm:max-w-[90vw] md:max-w-6xl"
                    layout
                >
                    <BentoItem {...ingredients[0]} index={0} className="h-[320px] sm:h-[360px] md:h-[400px] lg:col-span-2 lg:row-span-1" />
                    <BentoItem {...ingredients[1]} index={1} className="h-[320px] sm:h-[360px] md:h-[400px]" />
                    <BentoItem {...ingredients[2]} index={2} className="h-[280px] sm:h-[320px] md:h-[350px]" />
                    <BentoItem {...ingredients[3]} index={3} className="h-[280px] sm:h-[320px] md:h-[350px] lg:col-span-2" />
                    <BentoItem {...ingredients[4]} index={4} className="h-[320px] sm:h-[360px] md:h-[400px] lg:col-span-2" />
                    <BentoItem {...ingredients[5]} index={5} className="h-[320px] sm:h-[360px] md:h-[400px]" />
                </motion.div>
            </div>
        </section>
    );
}
