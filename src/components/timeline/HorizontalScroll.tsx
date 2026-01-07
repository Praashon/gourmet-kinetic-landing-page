"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TimelineNode } from "./TimelineNode";
import { TimelineLine } from "./TimelineLine";

const processSteps = [
    {
        step: 1,
        title: "Source",
        description: "We travel the world to find ingredients at their peak, building relationships with artisan producers.",
        image: "/process/source.jpg",
    },
    {
        step: 2,
        title: "Prepare",
        description: "Each element undergoes meticulous preparation, respecting centuries-old techniques.",
        image: "/process/prepare.jpg",
    },
    {
        step: 3,
        title: "Create",
        description: "Our chefs transform ingredients into edible art through innovation and precision.",
        image: "/process/create.jpg",
    },
    {
        step: 4,
        title: "Present",
        description: "Every dish arrives as a complete sensory experience, a story on your plate.",
        image: "/process/present.jpg",
    },
];

export function HorizontalScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

    const backgroundColor = useTransform(
        scrollYProgress,
        [0, 0.3, 0.7, 1],
        ["#0A0A0B", "#120f0d", "#1a1210", "#7C4D3A"]
    );

    const glowOpacity = useTransform(
        scrollYProgress,
        [0, 0.5, 1],
        [0.1, 0.3, 0.5]
    );

    return (
        <section
            ref={containerRef}
            className="relative"
            style={{ height: "400vh" }}
        >
            <motion.div
                className="sticky top-0 h-screen overflow-hidden"
                style={{ backgroundColor }}
            >
                <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        opacity: glowOpacity,
                        background: `
              radial-gradient(ellipse at 30% 30%, rgba(212, 175, 55, 0.2) 0%, transparent 50%),
              radial-gradient(ellipse at 70% 70%, rgba(124, 77, 58, 0.3) 0%, transparent 50%)
            `,
                    }}
                />

                <div className="absolute top-24 left-0 right-0 text-center z-20">
                    <motion.span
                        className="inline-block text-glaze text-sm tracking-[0.4em] uppercase font-medium mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Our Philosophy
                    </motion.span>
                    <motion.h2
                        className="text-4xl md:text-6xl font-bold text-white heading-display"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        The <span className="text-gradient">Process</span>
                    </motion.h2>
                </div>

                <div
                    ref={scrollRef}
                    className="absolute top-1/2 -translate-y-1/2 left-0 h-[500px] flex items-center"
                    style={{ width: "fit-content", position: "relative" }}
                >
                    <div className="w-[15vw] shrink-0" />

                    <motion.div
                        className="flex items-center gap-8"
                        style={{ x }}
                    >
                        <TimelineLine progress={scrollYProgress} />

                        {processSteps.map((step) => (
                            <TimelineNode
                                key={step.step}
                                {...step}
                                progress={scrollYProgress}
                            />
                        ))}
                    </motion.div>

                    <div className="w-[15vw] shrink-0" />
                </div>

                <motion.div
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-4"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                >
                    <div className="w-32 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255, 255, 255, 0.1)" }}>
                        <motion.div
                            className="h-full rounded-full"
                            style={{
                                scaleX: scrollYProgress,
                                transformOrigin: "left",
                                background: "linear-gradient(90deg, #D4AF37, #9B6B52)",
                            }}
                        />
                    </div>
                    <span className="text-white/40 text-xs tracking-[0.2em] uppercase font-medium">Scroll to explore</span>
                </motion.div>
            </motion.div>
        </section>
    );
}
