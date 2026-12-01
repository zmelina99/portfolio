"use client";

import Image from "next/image";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import { useLanguage } from "@/components/lang/LanguageProvider";
import { scrollToSection } from "@/lib/utils";

const SOCIAL = [
  {
    href: "https://github.com/zmelina99",
    label: "GitHub",
    Icon: Github,
    external: true,
  },
  {
    href: "https://www.linkedin.com/in/melina-zellweger-",
    label: "LinkedIn",
    Icon: Linkedin,
    external: true,
  },
  {
    href: "mailto:zmelina@gmail.com",
    label: "Email",
    Icon: Mail,
    external: false,
  },
];

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      // No fixed height: the full intro sets it, so the hero grows with
      // longer languages and narrower screens.
      className="relative overflow-hidden"
    >
      {/* A soft, pale wash behind the copy column keeps contrast steady over
          the moving surface; the right side stays open water. */}
      <div
        className="hero-scrim pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Same container and gutters as Case Studies, so both share one left edge */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl px-4 pb-6 pt-24 sm:px-6 sm:pt-28 lg:grid-cols-[minmax(0,36rem)_minmax(0,1fr)] lg:items-center lg:gap-x-12 lg:px-8 lg:pb-2 lg:pt-28">
        <div className="hero-copy animate-fade-in">
          <p className="text-lg leading-snug text-[var(--uw-body)] sm:text-xl lg:text-[1.625rem]">
            {t("hero.greeting")} 👋
          </p>
          <h1 className="hero-name mt-1">
            <span>Meli</span>
          </h1>
          <p className="hero-role mt-2 sm:mt-3">{t("hero.roleLabel")}</p>

          <p className="hero-tagline mt-3 sm:mt-4">{t("hero.title")}</p>

          <div className="type-lead mt-5 max-w-[34rem] space-y-4 text-[var(--uw-ink)]">
            <p>{t("hero.subtitle1")}</p>
            <p>{t("hero.subtitle2")}</p>
            <p className="font-medium">{t("hero.subtitle3")}</p>
          </div>

          {/* Primary action leads; the secondary and the social links follow quietly */}
          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-3">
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
            {/* No divider: in longer languages this group wraps under the
                buttons, where a leading rule would look stray */}
            <div className="-ml-2 flex items-center">
              {SOCIAL.map(({ href, label, Icon, external }) => (
                <a
                  key={href}
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  aria-label={label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--uw-link)] transition-colors duration-200 hover:bg-[#0A5A60]/10 hover:text-[var(--uw-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--uw-link)]"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative: the whale shark swims in from the open water on the
            right, head towards the copy. Below the actions on smaller screens. */}
        <div className="hero-shark" aria-hidden="true">
          <div className="hero-shark-swim">
            <Image
              src="/hero/whale-shark.webp"
              alt=""
              width={1400}
              height={700}
              priority
              sizes="(min-width: 1024px) 720px, (min-width: 640px) 560px, 100vw"
              className="hero-shark-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
