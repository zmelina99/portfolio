"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/lang/LanguageProvider";

const MAX_DEPTH = 40; // Maximum depth in meters

export default function DiveDepthIndicator() {
  const [progress, setProgress] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0);
    };
    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const depth = Math.round(progress * MAX_DEPTH);
  const fill = `${progress * 100}%`;

  return (
    <>
      {/* Hairline rail for narrower screens: inside the 16px page gutter,
          below the fixed header, so it never covers content or controls. */}
      <div
        className="min-[1400px]:hidden fixed right-[3px] top-20 bottom-6 w-[2px] z-40 rounded-full bg-[rgba(10,74,82,0.1)] pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-0 w-full rounded-full bg-[#13858A]/70 transition-[height] duration-150"
          style={{ height: fill }}
        />
      </div>

      {/* Slim gauge only where the page has side margin to hold it (≥1400px:
          the 1152px content column leaves ~124px on each side). A muted
          glass panel reads on both the pale water and the deep Contact. */}
      <div
        className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden min-[1400px]:block pointer-events-none"
        role="img"
        aria-label={`${t("depthMeter.depth")}: ${depth}m`}
      >
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-white/15 bg-[rgba(8,52,60,0.32)] px-1.5 py-3 text-[#E3F4F2] shadow-[0_8px_20px_-12px_rgba(4,30,36,0.5)] backdrop-blur-md">
          <div className="text-[10px] font-medium leading-none opacity-80">
            {t("depthMeter.depth")}
          </div>
          {/* "0 m" on one line */}
          <div className="whitespace-nowrap leading-none">
            <span className="font-serif text-base tabular-nums">{depth}</span>{" "}
            <span className="text-[10px] opacity-75">m</span>
          </div>

          {/* Visual depth bar */}
          <div className="relative h-24 w-[3px] overflow-hidden rounded-full bg-white/15">
            <div
              className="absolute top-0 w-full rounded-full bg-[#9FE3DC] transition-[height] duration-300"
              style={{ height: fill }}
            />
          </div>

          {/* Depth indicators */}
          <div className="flex flex-col gap-0.5 text-[9px] leading-tight opacity-75">
            <div className="flex items-center gap-1">
              <div className="h-1 w-1 rounded-full bg-[#9FE3DC]" />
              <span>{t("depthMeter.surface")}</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="h-1 w-1 rounded-full bg-[#4DCCCC]" />
              <span>20m</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="h-1 w-1 rounded-full bg-[#F8A58E]" />
              <span>40m</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
