"use client";

import { motion, MotionValue } from "framer-motion";

interface TimelineLineProps {
    progress: MotionValue<number>;
}

export function TimelineLine({ progress }: TimelineLineProps) {
    return (
        <svg
            className="absolute top-1/2 left-0 w-full h-1 -translate-y-1/2 pointer-events-none"
            preserveAspectRatio="none"
        >
            <motion.line
                x1="0%"
                y1="50%"
                x2="100%"
                y2="50%"
                stroke="rgba(124, 77, 58, 0.3)"
                strokeWidth="2"
                strokeLinecap="round"
            />
            <motion.line
                x1="0%"
                y1="50%"
                x2="100%"
                y2="50%"
                stroke="#D4AF37"
                strokeWidth="2"
                strokeLinecap="round"
                style={{
                    pathLength: progress,
                }}
            />
        </svg>
    );
}
