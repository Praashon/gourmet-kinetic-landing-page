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

const headerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.34, 1.56, 0.64, 1],
        },
    },
};

export function BentoGrid() {
    return (
        <section className="relative py-32 bg-obsidian overflow-hidden">
            <div
                className="absolute inset-0 opacity-30"
                style={{
                    background: "radial-gradient(ellipse at 20% 50%, rgba(124, 77, 58, 0.2) 0%, transparent 50%)",
                }}
            />

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <motion.div
                    className="text-center mb-20"
                    variants={headerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                >
                    <motion.span
                        className="text-glaze text-sm tracking-[0.3em] uppercase font-medium"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        Curated Selection
                    </motion.span>
                    <motion.h2
                        className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mt-4"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        Ingredients as Art
                    </motion.h2>
                    <motion.p
                        className="text-white/50 text-lg md:text-xl mt-6 max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                    >
                        Each element carefully chosen from the finest sources around the world
                    </motion.p>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
                    layout
                >
                    <BentoItem {...ingredients[0]} index={0} className="h-[400px] lg:col-span-2" />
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
