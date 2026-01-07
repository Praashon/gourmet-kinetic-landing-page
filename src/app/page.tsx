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

      <footer className="py-12 bg-obsidian border-t border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-white/40 text-sm">
              Gourmet Kinetic. All rights reserved.
            </div>
            <div className="flex gap-8 text-white/40 text-sm">
              <a href="#" className="hover:text-glaze transition-colors">Privacy</a>
              <a href="#" className="hover:text-glaze transition-colors">Terms</a>
              <a href="#" className="hover:text-glaze transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
