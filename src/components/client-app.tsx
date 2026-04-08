"use client";

import { useState } from "react";
import { ThemeProvider } from "@/context/theme-context";
import { SoundProvider } from "@/context/sound-context";
import Loader from "@/components/loader";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import AboutCard from "@/components/about-card";
import LocationCard from "@/components/location-card";
import SocialsCard from "@/components/socials-card";
import QuoteCard from "@/components/quote-card";
import ExperienceCard from "@/components/experience-card";
import SkillsCard from "@/components/skills-card";
import ProjectsSection from "@/components/projects-section";
import ContactSection from "@/components/contact-section";
import { motion } from "framer-motion";

export default function ClientApp() {
  const [loading, setLoading] = useState(true);

  return (
    <ThemeProvider>
      <SoundProvider>
        {loading && <Loader onComplete={() => setLoading(false)} />}
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Navbar />

            {/* Hero — full width, outside max-w container */}
            <Hero />

            <main className="max-w-5xl mx-auto px-6">
              <section className="py-16">
                <div className="grid grid-cols-12 gap-4">
                  <AboutCard />
                  <LocationCard />
                  <SocialsCard />
                  <QuoteCard />
                  <ExperienceCard />
                  <SkillsCard />
                </div>
              </section>

              <ProjectsSection />
              <ContactSection />
            </main>
          </motion.div>
        )}
      </SoundProvider>
    </ThemeProvider>
  );
}
