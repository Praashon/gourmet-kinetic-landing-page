"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useMousePosition } from "@/hooks/use-mouse-position";
import Image from "next/image";

interface ParallaxImageProps {
    src: string;
    alt: string;
    className?: string;
}

export function ParallaxImage({ src, alt, className = "" }: ParallaxImageProps) {
    const { normalizedX, normalizedY } = useMousePosition();

    const springConfig = { stiffness: 100, damping: 30, mass: 0.5 };

    const x = useSpring(useTransform(() => normalizedX * -20), springConfig);
    const y = useSpring(useTransform(() => normalizedY * -20), springConfig);
    const rotateX = useSpring(useTransform(() => normalizedY * 5), springConfig);
    const rotateY = useSpring(useTransform(() => normalizedX * -5), springConfig);

    return (
        <motion.div
            className={`relative gpu-accelerated ${className}`}
            style={{
                x,
                y,
                rotateX,
                rotateY,
                perspective: 1000,
            }}
        >
            <div className="relative w-full h-full">
                <Image
                    src={src}
                    alt={alt}
                    fill
                    priority
                    className="object-cover rounded-spatial"
                    sizes="(max-width: 768px) 100vw, 60vw"
                />
                <div
                    className="absolute inset-0 rounded-spatial"
                    style={{
                        background: "linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(124, 77, 58, 0.2) 100%)",
                        mixBlendMode: "overlay",
                    }}
                />
            </div>
        </motion.div>
    );
}
