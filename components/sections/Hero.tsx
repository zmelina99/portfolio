"use client";

import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import { useLanguage } from "@/components/lang/LanguageProvider";
import { scrollToSection } from "@/lib/utils";

const SOCIAL = [
  { href: "https://github.com/zmelina99", label: "GitHub", Icon: Github, external: true },
  { href: "https://www.linkedin.com/in/melina-zellweger-", label: "LinkedIn", Icon: Linkedin, external: true },
  { href: "mailto:zmelina@gmail.com", label: "Email", Icon: Mail, external: false },
];

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      // Capped height: on tall desktops the Case Studies heading peeks into
      // the first screen; on shorter screens the copy sets the height.
      className="relative flex min-h-[min(100svh,52rem)] items-center overflow-hidden"
    >
      {/* A soft, pale wash behind the copy column keeps contrast steady over
          the moving surface; the right side stays open water. */}
      <div className="hero-scrim pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Same container and gutters as Case Studies, so both share one left edge */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pb-14 sm:pt-32 lg:px-8 lg:pt-36">
        <div className="hero-copy max-w-[40rem] animate-fade-in">
          <p className="text-lg leading-snug text-[var(--uw-body)] sm:text-xl">
            {t("hero.greeting")} 👋
          </p>
          <h1 className="hero-name mt-1">
            <span>Meli</span>
          </h1>
          <p className="hero-role mt-2 sm:mt-3">{t("hero.roleLabel")}</p>

          <p className="mt-6 font-serif text-xl italic leading-snug text-[#0A4E54] [text-wrap:balance] sm:text-[1.375rem]">
            {t("hero.title")}
          </p>

          <div className="type-lead mt-5 max-w-[34rem] space-y-4 text-[var(--uw-ink)]">
            <p>{t("hero.subtitle1")}</p>
            <p>{t("hero.subtitle2")}</p>
            <p className="font-medium">{t("hero.subtitle3")}</p>
          </div>

          {/* Primary action leads; the secondary and the social links follow quietly */}
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-3">
            <button
              type="button"
              onClick={() => scrollToSection("case-studies")}
              className="uw-btn uw-btn--primary uw-btn--lead"
            >
              {t("hero.cta.caseStudies")}
              <ArrowDown className="uw-btn-nudge-y" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="uw-btn uw-btn--quiet"
            >
              {t("hero.cta.contact")}
            </button>
            <div className="-ml-1 flex items-center sm:ml-1 sm:border-l sm:border-[var(--uw-line)] sm:pl-2">
              {SOCIAL.map(({ href, label, Icon, external }) => (
                <a
                  key={href}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--uw-link)] transition-colors duration-200 hover:bg-[#0A5A60]/10 hover:text-[var(--uw-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--uw-link)]"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Scroll cue, on the same left edge as the copy */}
          <div className="pointer-events-none mt-10 flex items-center gap-2 text-sm font-medium tracking-wide text-[var(--uw-link)] sm:mt-12">
            <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
            <span>{t("hero.cta.diveDeeper")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
