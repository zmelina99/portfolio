"use client";

import type { ReactNode } from "react";
import { Compass, MapPin, MessageSquareQuote, Search, Settings2, TrendingUp } from "lucide-react";
import { useLanguage } from "@/components/lang/LanguageProvider";

/** Detailed engineering write-ups, shown in the shared case study modal. */

const code = "text-[#00787A] bg-[#009293]/10 px-1 py-0.5 rounded text-[0.9em]";
const list =
  "space-y-2.5 text-[15px] leading-[1.7] max-w-[65ch] list-disc pl-5 marker:text-[#13A5A8]";
const para = "text-[15px] leading-[1.7] max-w-[65ch]";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Renders `code` and **bold** markers found in translated strings. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("`") ? (
          <code key={i} className={code}>{part.slice(1, -1)}</code>
        ) : part.startsWith("**") ? (
          <strong key={i}>{part.slice(2, -2)}</strong>
        ) : (
          part
        )
      )}
    </>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="text-left text-[var(--uw-body)] divide-y divide-[rgba(10,74,82,0.12)] [&>*]:py-7 [&>*:first-child]:pt-0 [&>*:last-child]:pb-0">
      {children}
    </div>
  );
}

function Heading({ icon: Icon, children }: { icon: typeof Compass; children: ReactNode }) {
  return (
    <h3 className="mb-3 flex items-center gap-2.5 font-[family-name:var(--font-playfair)] text-xl font-semibold text-[var(--uw-ink)]">
      <Icon className="h-5 w-5 shrink-0 text-[#00787A]" strokeWidth={1.75} aria-hidden="true" />
      {children}
    </h3>
  );
}

export function HiveDetails() {
  const { t } = useLanguage();
  return (
    <Shell>
      <section>
        <Heading icon={Compass}>{t("caseStudies.modal.context")}</Heading>
        <p className={para}>{t("caseStudies.hive.detail.context")}</p>
      </section>
      <section>
        <Heading icon={Settings2}>{t("caseStudies.hive.detail.builtTitle")}</Heading>
        <ul className={list}>
          <li>{t("caseStudies.hive.detail.built1")}</li>
          <li>{t("caseStudies.hive.detail.built2")}</li>
          <li>{t("caseStudies.hive.detail.built3")}</li>
          <li>{t("caseStudies.hive.detail.built4")}</li>
        </ul>
      </section>
      <section>
        <Heading icon={TrendingUp}>{t("caseStudies.modal.impact")}</Heading>
        <ul className={list}>
          <li>{t("caseStudies.hive.detail.impact1")}</li>
          <li>{t("caseStudies.hive.detail.impact2")}</li>
          <li>{t("caseStudies.hive.detail.impact3")}</li>
        </ul>
      </section>
    </Shell>
  );
}

export function BilingueDetails() {
  const { t } = useLanguage();
  return (
    <Shell>
      <section>
        <Heading icon={Compass}>{t("caseStudies.bilingue.detail.briefTitle")}</Heading>
        <p className={para}>{t("caseStudies.bilingue.detail.brief")}</p>
      </section>
      <section>
        <Heading icon={Settings2}>{t("caseStudies.bilingue.detail.builtTitle")}</Heading>
        <ul className={list}>
          <li>{t("caseStudies.bilingue.detail.built1")}</li>
          <li>{t("caseStudies.bilingue.detail.built2")}</li>
          <li>{t("caseStudies.bilingue.detail.built3")}</li>
          <li>{t("caseStudies.bilingue.detail.built4")}</li>
        </ul>
        <p className={`mt-4 ${para}`}>{t("caseStudies.bilingue.detail.why")}</p>
      </section>
      <section>
        <Heading icon={MapPin}>{t("caseStudies.bilingue.detail.statusTitle")}</Heading>
        <p className={para}>{t("caseStudies.bilingue.detail.status")}</p>
      </section>
    </Shell>
  );
}

export function ChartsDetails() {
  const { t } = useLanguage();
  const rows = [
    { label: "caseStudies.labels.problem", text: "caseStudies.charts.problem", icon: Compass },
    { label: "caseStudies.labels.actions", text: "caseStudies.charts.actions", icon: Settings2 },
    { label: "caseStudies.labels.impact", text: "caseStudies.charts.impact", icon: TrendingUp },
  ];
  return (
    <Shell>
      <section>
        <p className={para}>{t("caseStudies.charts.subtitle")}</p>
      </section>
      {rows.map((row) => (
        <section key={row.label}>
          <Heading icon={row.icon}>{t(row.label)}</Heading>
          <p className={para}>{t(row.text)}</p>
        </section>
      ))}
    </Shell>
  );
}

export function NxDetails() {
  const { t } = useLanguage();
  return (
    <Shell>

      {/* At a glance (the summary that used to sit on the overview card) */}
      <dl className="grid gap-3 sm:grid-cols-3 text-sm">
        {(["problem", "actions", "impact"] as const).map((k) => (
          <div key={k} className="rounded-lg bg-[#E6F5F3] p-4">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00787A]">
              {t(`caseStudies.labels.${k}`)}
            </dt>
            <dd className="mt-1.5 leading-relaxed text-[var(--uw-body)]">{t(`caseStudies.nx.${k}`)}</dd>
          </div>
        ))}
      </dl>

      {/* Context */}
      <section>
        <Heading icon={Compass}>{t("caseStudies.modal.context")}</Heading>
        <p className={para}>{t("caseStudies.modal.contextText")}</p>
      </section>

      {/* Key Findings */}
      <section>
        <Heading icon={Search}>{t("caseStudies.modal.keyFindings")}</Heading>
        <div className="space-y-5">
          <div>
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#00787A]">{t("caseStudies.nx.detail.g1.title")}</h4>
            <ul className={list}>
              {range(5).map((j) => (
                <li key={j}><Rich text={t(`caseStudies.nx.detail.g1.i${j + 1}`)} /></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#00787A]">{t("caseStudies.nx.detail.g2.title")}</h4>
            <ul className={list}>
              {range(4).map((j) => (
                <li key={j}><Rich text={t(`caseStudies.nx.detail.g2.i${j + 1}`)} /></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#00787A]">{t("caseStudies.nx.detail.g3.title")}</h4>
            <ul className={list}>
              {range(3).map((j) => (
                <li key={j}><Rich text={t(`caseStudies.nx.detail.g3.i${j + 1}`)} /></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#00787A]">{t("caseStudies.nx.detail.g4.title")}</h4>
            <ul className={list}>
              {range(2).map((j) => (
                <li key={j}><Rich text={t(`caseStudies.nx.detail.g4.i${j + 1}`)} /></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Actions Recommended */}
      <section>
        <Heading icon={Settings2}>{t("caseStudies.modal.actionsRecommended")}</Heading>
        <ul className={list}>
          {range(7).map((j) => (
            <li key={j}><Rich text={t(`caseStudies.nx.detail.action${j + 1}`)} /></li>
          ))}
        </ul>
      </section>

      {/* Impact */}
      <section>
        <Heading icon={TrendingUp}>{t("caseStudies.modal.impact")}</Heading>
        <ul className={list}>
          {range(5).map((j) => (
            <li key={j}><Rich text={t(`caseStudies.nx.detail.impact${j + 1}`)} /></li>
          ))}
        </ul>
      </section>

      {/* Takeaway */}
      <section>
        <Heading icon={MessageSquareQuote}>{t("caseStudies.modal.takeaway")}</Heading>
        <p className={para}>{t("caseStudies.modal.takeawayText")}</p>
      </section>
    </Shell>
  );
}
