"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import Image from "next/image";

interface TimelineNodeProps {
    step: number;
    title: string;
    description: string;
    image: string;
    progress: MotionValue<number>;
}

export function TimelineNode({ step, title, description, image, progress }: TimelineNodeProps) {
    const nodeProgress = (step - 1) / 4;

    const opacity = useTransform(
        progress,
        [nodeProgress - 0.1, nodeProgress, nodeProgress + 0.2],
        [0.3, 1, 1]
    );

    const scale = useTransform(
        progress,
        [nodeProgress - 0.1, nodeProgress, nodeProgress + 0.15],
        [0.9, 1, 1]
    );

    const y = useTransform(
        progress,
        [nodeProgress - 0.15, nodeProgress, nodeProgress + 0.1],
        [30, 0, 0]
    );

    return (
        <motion.div
            className="flex-shrink-0 w-[400px] md:w-[500px] flex flex-col items-center text-center px-8"
            style={{ opacity, scale, y }}
        >
            <motion.div
                className="relative w-full h-[300px] md:h-[350px] rounded-spatial overflow-hidden mb-8"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
            >
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover"
                    sizes="500px"
                />
                <div
                    className="absolute inset-0"
                    style={{
                        background: "linear-gradient(180deg, transparent 60%, rgba(10, 10, 11, 0.8) 100%)",
                    }}
                />
            </motion.div>

            <div className="relative mb-6">
                <motion.div
                    className="w-12 h-12 rounded-full bg-glaze flex items-center justify-center text-obsidian font-bold text-lg"
                    style={{ scale }}
                >
                    {step}
                </motion.div>
                <div className="absolute -inset-2 rounded-full bg-glaze/20 -z-10" />
            </div>

            <motion.h3
                className="text-2xl md:text-3xl font-semibold text-white mb-4"
                style={{ opacity }}
            >
                {title}
            </motion.h3>

            <motion.p
                className="text-white/60 text-base md:text-lg leading-relaxed max-w-sm"
                style={{ opacity }}
            >
                {description}
            </motion.p>
        </motion.div>
    );
}
