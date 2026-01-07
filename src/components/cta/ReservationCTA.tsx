"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "./MagneticButton";

export function ReservationCTA() {
    return (
        <section className="relative py-32 md:py-48 bg-obsidian overflow-hidden">
            <div
                className="absolute inset-0"
                style={{
                    background: "radial-gradient(ellipse at 50% 100%, rgba(212, 175, 55, 0.15) 0%, transparent 60%)",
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
                        className="text-glaze text-sm tracking-[0.3em] uppercase font-medium"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        Begin Your Journey
                    </motion.span>

                    <motion.h2
                        className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mt-4 mb-6"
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
                        className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto"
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
                    className="flex justify-center"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    <MagneticButton
                        className="w-full max-w-xl py-8 md:py-10 bg-gradient-to-r from-umber to-glaze text-obsidian font-bold text-xl md:text-2xl rounded-spatial"
                        onClick={() => console.log("Reservation clicked")}
                    >
                        Reserve Your Table
                    </MagneticButton>
                </motion.div>

                <motion.div
                    className="flex justify-center gap-12 mt-16 text-white/40"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 }}
                >
                    <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-white mb-1">24</div>
                        <div className="text-sm uppercase tracking-wider">Seats</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-white mb-1">12</div>
                        <div className="text-sm uppercase tracking-wider">Courses</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-white mb-1">3h</div>
                        <div className="text-sm uppercase tracking-wider">Experience</div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
