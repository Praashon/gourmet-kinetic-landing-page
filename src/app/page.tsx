import { Hero } from "@/components/hero";
import { BentoGrid } from "@/components/bento";
import { HorizontalScroll } from "@/components/timeline";
import { ReservationCTA } from "@/components/cta";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <BentoGrid />
      <HorizontalScroll />
      <ReservationCTA />

      <footer className="relative py-8 sm:py-10 md:py-12 bg-obsidian border-t border-white/5">
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: "linear-gradient(90deg, transparent 0%, rgba(212, 175, 55, 0.4) 50%, transparent 100%)",
          }}
        />
        <div className="w-full flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="flex flex-col items-center gap-4 sm:gap-6 text-center max-w-6xl">
            <div className="text-white/40 text-xs sm:text-sm tracking-wider">
              © 2026 Gourmet Kinetic. All rights reserved.
            </div>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 text-white/40 text-xs sm:text-sm">
              <a
                href="#"
                className="relative hover:text-glaze transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]"
              >
                Privacy
              </a>
              <a
                href="#"
                className="relative hover:text-glaze transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]"
              >
                Terms
              </a>
              <a
                href="#"
                className="relative hover:text-glaze transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
