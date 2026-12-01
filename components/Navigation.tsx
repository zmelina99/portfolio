"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "@/components/lang/LanguageSwitcher";
import { useLanguage } from "@/components/lang/LanguageProvider";
import { scrollToSection } from "@/lib/utils";

const NAV_ITEMS = [
  { labelKey: "nav.home", id: "home" },
  { labelKey: "nav.caseStudies", id: "case-studies" },
  { labelKey: "nav.about", id: "about" },
  { labelKey: "nav.experience", id: "experience" },
  { labelKey: "nav.skills", id: "skills" },
  { labelKey: "nav.passions", id: "passions" },
  { labelKey: "nav.contact", id: "contact" },
];

/** The section whose top has passed a line just below the header. */
function findActiveSection(): string {
  const line = 64 + window.innerHeight * 0.3;
  let active = NAV_ITEMS[0].id;
  for (const { id } of NAV_ITEMS) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= line) active = id;
  }
  // At the very bottom the last (short) section counts as active
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    active = NAV_ITEMS[NAV_ITEMS.length - 1].id;
  }
  return active;
}

export default function Navigation() {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  // While a nav click scrolls smoothly, keep the clicked item active instead
  // of flickering through every section on the way.
  const pendingRef = useRef<{ id: string; until: number } | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setIsScrolled(window.scrollY > 50);
      const pending = pendingRef.current;
      if (pending && performance.now() < pending.until) {
        setActiveId(pending.id);
        return;
      }
      pendingRef.current = null;
      setActiveId(findActiveSection());
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onScrollEnd = () => {
      pendingRef.current = null;
      onScroll();
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd);
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Escape closes the mobile menu and hands focus back to its toggle
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  const goToSection = (sectionId: string) => {
    if (scrollToSection(sectionId)) {
      pendingRef.current = { id: sectionId, until: performance.now() + 1200 };
      setActiveId(sectionId);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-[background-color,box-shadow] duration-300 ${
        isScrolled
          ? "bg-[#0B4148]/90 backdrop-blur-md shadow-lg shadow-[#063238]/20 border-b border-white/10"
          : "bg-[#0B4148]/55 backdrop-blur-sm border-b border-white/10"
      }`}
      aria-label="Main navigation"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 h-16">
          {/* Logo */}
          <button
            type="button"
            onClick={() => goToSection("home")}
            className="mr-auto whitespace-nowrap font-serif text-xl lg:text-2xl text-[#F2FBFA] hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded"
          >
            Melina Zellweger
          </button>

          {/* Desktop Navigation */}
          <ul className="hidden xl:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => goToSection(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`nav-link ${isActive ? "nav-link--active" : ""}`}
                  >
                    {t(item.labelKey)}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Language selector stays in the bar at every width */}
          <div className="xl:ml-2 xl:pl-3 xl:border-l xl:border-white/20">
            <LanguageSwitcher />
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            type="button"
            className="xl:hidden -mr-2 inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#E3F4F2] hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div id="mobile-menu" className="xl:hidden bg-[#0B4148]/95 backdrop-blur-md border-t border-white/10 max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <ul className="max-w-6xl mx-auto px-4 sm:px-6 pt-2 pb-4 space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => goToSection(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`nav-link nav-link--block ${isActive ? "nav-link--active" : ""}`}
                  >
                    {t(item.labelKey)}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
}
