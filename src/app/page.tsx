"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Connect } from "@/components/sections/connect";
import { Intro } from "@/components/sections/intro";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Work } from "@/components/sections/work";

export default function Home() {
  const [isDark, setIsDark] = useState(true);
  const [activeSection, setActiveSection] = useState("intro");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["intro", "work", "projects", "skills", "connect"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= window.innerHeight * 0.5) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => setIsDark(!isDark);

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative selection:bg-primary/20">
      {/* Background Gradient */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none"></div>

      {/* Navigation */}
      <nav className="fixed left-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4">
        {["intro", "work", "projects", "skills", "connect"].map((section) => (
          <button
            type="button"
            key={section}
            onClick={() => scrollToSection(section)}
            className={`w-2 h-8 rounded-full transition-all duration-500 ${
              activeSection === section
                ? "bg-foreground scale-y-125"
                : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
            }`}
            aria-label={`Navigate to ${section}`}
          />
        ))}
      </nav>

      {/* Mobile Filter & Theme Button */}
      <div className="fixed top-6 right-6 z-50 flex items-center gap-4">
        <button
          type="button"
          onClick={toggleTheme}
          className="p-3 rounded-full bg-background/80 backdrop-blur-md border border-border/50 hover:border-border transition-all duration-300 shadow-sm"
          aria-label="Toggle theme"
        >
          {isDark ? (
            <Moon className="w-5 h-5 text-foreground" />
          ) : (
            <Sun className="w-5 h-5 text-foreground" />
          )}
        </button>
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-3 rounded-full bg-background/80 backdrop-blur-md border border-border/50 hover:border-border transition-all duration-300 shadow-sm"
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-lg flex items-center justify-center lg:hidden"
          >
            <div className="flex flex-col items-center gap-8 text-2xl font-light">
              {["Intro", "Work", "Projects", "Skills", "Connect"].map(
                (item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="hover:text-primary transition-colors"
                  >
                    {item}
                  </button>
                ),
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16 overflow-hidden">
        <Intro />
        <Work />
        <Projects />
        <Skills />
        <Connect />

        <footer className="py-12 sm:py-16 border-t border-border">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 sm:gap-8">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">
                © 2025 Manasa Lakshmi Bokka. All rights reserved.
              </div>
              <div className="text-xs text-muted-foreground">
                Built with Next.js, Tailwind CSS & Framer Motion
              </div>
            </div>

            <a
              href="https://github.com/bmanasa28/portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              View Source
            </a>
          </div>
        </footer>
      </main>

      <div className="fixed bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none z-10"></div>
    </div>
  );
}
