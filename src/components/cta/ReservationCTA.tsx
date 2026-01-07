"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "./MagneticButton";

export function ReservationCTA() {
    return (
        <section className="relative py-32 md:py-48 overflow-hidden">
            <div
                className="absolute inset-0"
                style={{
                    background: `
            radial-gradient(ellipse at 50% 100%, rgba(212, 175, 55, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse at 20% 50%, rgba(124, 77, 58, 0.1) 0%, transparent 40%),
            radial-gradient(ellipse at 80% 20%, rgba(212, 175, 55, 0.05) 0%, transparent 30%),
            linear-gradient(180deg, #0A0A0B 0%, #0c0c0d 100%)
          `,
                }}
            />

            <div
                className="absolute bottom-0 left-0 right-0 h-px"
                style={{
                    background: "linear-gradient(90deg, transparent 0%, rgba(212, 175, 55, 0.3) 50%, transparent 100%)",
                }}
            />

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <motion.div
                    className="text-center mb-16"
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
                        Begin Your Journey
                    </motion.span>

                    <motion.h2
                        className="text-4xl md:text-6xl lg:text-7xl font-bold text-white heading-display mb-6"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        Ready to Experience
                        <br />
                        <span className="text-gradient">the Extraordinary?</span>
                    </motion.h2>

                    <motion.p
                        className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                    >
                        Limited seating ensures an intimate experience.
                        Reserve your table and let the journey begin.
                    </motion.p>
                </motion.div>

                <motion.div
                    className="flex justify-center mb-20"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    <MagneticButton
                        className="w-full max-w-xl py-8 md:py-10 font-bold text-xl md:text-2xl"
                        onClick={() => console.log("Reservation clicked")}
                    >
                        Reserve Your Table
                    </MagneticButton>
                </motion.div>

                <motion.div
                    className="flex justify-center gap-16 md:gap-24"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 }}
                >
                    {[
                        { value: "24", label: "Seats" },
                        { value: "12", label: "Courses" },
                        { value: "3h", label: "Experience" },
                    ].map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            className="text-center"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.8 + index * 0.1 }}
                        >
                            <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                                {stat.value}
                            </div>
                            <div className="text-white/40 text-sm uppercase tracking-[0.2em] font-medium">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
