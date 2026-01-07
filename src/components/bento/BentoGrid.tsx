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
        <section className="relative py-32 overflow-hidden">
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

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <motion.div
                    className="text-center mb-20"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.span
                        className="inline-block text-glaze text-sm tracking-[0.4em] uppercase font-medium mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        Curated Selection
                    </motion.span>
                    <motion.h2
                        className="text-4xl md:text-6xl lg:text-7xl font-bold text-white heading-display mb-6"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        Ingredients as <span className="text-gradient">Art</span>
                    </motion.h2>
                    <motion.p
                        className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                    >
                        Each element carefully chosen from the finest sources around the world
                    </motion.p>
                </motion.div>

                <div className="section-divider mb-16" />

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
                    layout
                >
                    <BentoItem {...ingredients[0]} index={0} className="h-[400px] lg:col-span-2 lg:row-span-1" />
                    <BentoItem {...ingredients[1]} index={1} className="h-[400px]" />
                    <BentoItem {...ingredients[2]} index={2} className="h-[350px]" />
                    <BentoItem {...ingredients[3]} index={3} className="h-[350px] lg:col-span-2" />
                    <BentoItem {...ingredients[4]} index={4} className="h-[400px] lg:col-span-2" />
                    <BentoItem {...ingredients[5]} index={5} className="h-[400px]" />
                </motion.div>
            </div>
        </section>
    );
}
