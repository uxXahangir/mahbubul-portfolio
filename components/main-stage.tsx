"use client";

import { AnimatePresence, motion } from "framer-motion";

import { usePortfolioStore } from "@/lib/store/portfolio-store";
import { AboutSection } from "@/components/stage/about-section";
import { ContactForm } from "@/components/stage/contact-form";
import { ProjectGrid } from "@/components/stage/project-grid";

export function MainStage() {
  const currentView = usePortfolioStore((state) => state.currentView);

  return (
    <section className="h-full rounded-2xl border border-white/10 bg-black/30 p-5 shadow-2xl shadow-black/40">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="h-full"
        >
          {currentView === "projects" && <ProjectGrid />}
          {currentView === "about" && <AboutSection />}
          {currentView === "contact" && <ContactForm />}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
