"use client"

import { useCallback, useState, type ReactNode } from "react"
import { ArrowRight, Rocket, TrendingUp } from "lucide-react"
import { Modal, type ModalMetric } from "@/components/ui/modal"
import { useLanguage } from "@/components/lang/LanguageProvider"
import WhitelabelMockup from "@/components/case-studies/WhitelabelMockup"
import ResponsiveChart from "@/components/case-studies/ResponsiveChart"
import DependencyGraph from "@/components/case-studies/DependencyGraph"
import BilingueVisual from "@/components/case-studies/BilingueVisual"
import { BilingueDetails, ChartsDetails, HiveDetails, NxDetails } from "@/components/case-studies/CaseStudyDetails"
import type { Language } from "@/lib/langPref"

type StudyId = "hive" | "charts" | "nx" | "bilingue"

const DETAILS: Record<
  StudyId,
  {
    titleKey: string
    Body: () => ReactNode
    tags: string[]
    /** Only results that already exist in the translations; no invented numbers */
    metrics?: { icon: ReactNode; labelKey: string; valueKey: string }[]
  }
> = {
  hive: {
    titleKey: "caseStudies.hive.title",
    Body: HiveDetails,
    tags: ["React", "Ionic/Capacitor", "Nx", "Theming", "Feature flags", "i18n"],
    metrics: [
      {
        icon: <TrendingUp className="h-6 w-6" strokeWidth={1.75} />,
        labelKey: "caseStudies.hive.stat1.label",
        valueKey: "caseStudies.hive.stat1.value",
      },
      {
        icon: <Rocket className="h-6 w-6" strokeWidth={1.75} />,
        labelKey: "caseStudies.hive.stat2.label",
        valueKey: "caseStudies.hive.stat2.value",
      },
    ],
  },
  charts: {
    titleKey: "caseStudies.charts.title",
    Body: ChartsDetails,
    tags: ["React", "Performance", "Mobile", "UX", "Optimization"],
  },
  nx: {
    titleKey: "caseStudies.nx.title",
    Body: NxDetails,
    tags: ["Nx", "TypeScript", "Architecture", "DX", "Monorepo", "Governance"],
  },
  bilingue: {
    titleKey: "caseStudies.bilingue.title",
    Body: BilingueDetails,
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "i18n (DE · FR · EN)", "Resend"],
  },
}

// Order of the shared row below the featured Hivepower story.
const ROW: {
  id: Exclude<StudyId, "hive">
  Visual: () => ReactNode
  eyebrowKey: string
  titleKey: string
  summaryKey: string
  linkKey: string
}[] = [
  {
    id: "charts",
    Visual: ResponsiveChart,
    eyebrowKey: "caseStudies.charts.title",
    titleKey: "caseStudies.charts.headline",
    summaryKey: "caseStudies.charts.summary",
    linkKey: "caseStudies.readMore",
  },
  {
    id: "nx",
    Visual: DependencyGraph,
    eyebrowKey: "caseStudies.nx.title",
    titleKey: "caseStudies.nx.headline",
    summaryKey: "caseStudies.nx.summary",
    linkKey: "caseStudies.readFullAudit",
  },
  {
    id: "bilingue",
    Visual: BilingueVisual,
    eyebrowKey: "caseStudies.bilingue.kicker",
    titleKey: "caseStudies.bilingue.title",
    summaryKey: "caseStudies.bilingue.summary",
    linkKey: "caseStudies.readMore",
  },
]

/**
 * The result phrase already present in each summary, per language. It is
 * styled in place (never rewritten); if a translation changes and the phrase
 * is no longer found, the summary simply renders without emphasis.
 */
const RESULT_PHRASE: Partial<Record<StudyId, Record<Language, string>>> = {
  charts: { en: "60fps on mobile", fr: "60 fps sur mobile", es: "60fps en móvil" },
  nx: {
    en: "Builds got 50% faster",
    fr: "Les builds sont devenus 50 % plus rapides",
    es: "Los builds fueron un 50% más rápidos",
  },
}

function Emphasize({ text, phrase }: { text: string; phrase?: string }) {
  const at = phrase ? text.indexOf(phrase) : -1
  if (!phrase || at === -1) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <strong className="uw-result">{phrase}</strong>
      {text.slice(at + phrase.length)}
    </>
  )
}

function ReadMore({ label, context, onClick }: { label: string; context: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-haspopup="dialog" className="uw-link text-base sm:text-[1.0625rem]">
      {label}
      <span className="sr-only">: {context}</span>
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  )
}

export default function CaseStudies() {
  const { t, language } = useLanguage()
  const [openId, setOpenId] = useState<StudyId | null>(null)
  const close = useCallback(() => setOpenId(null), [])
  const open = openId ? DETAILS[openId] : null

  return (
    <>
      <section
        id="case-studies"
        aria-labelledby="case-studies-title"
        className="uw-section relative"
      >
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <header className="max-w-3xl">
            <h2
              id="case-studies-title"
              className="type-display"
            >
              {t("caseStudies.title")}
            </h2>
            <p className="type-lead mt-4 max-w-[52ch] [text-wrap:balance]">
              {t("caseStudies.description")}
            </p>
          </header>

          {/* Featured: Hivepower whitelabel platform */}
          <article
            id="cs-hive"
            aria-labelledby="cs-hive-title"
            className="uw-stack scroll-mt-24 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-14 [grid-template-areas:'head'_'visual'_'body'] lg:[grid-template-areas:'head_visual'_'body_visual']"
          >
            <div className="[grid-area:head] self-end">
              <p className="uw-label text-[#0A5A60]">{t("caseStudies.hive.kicker")}</p>
              <h3
                id="cs-hive-title"
                className="type-feature mt-3"
              >
                {t("caseStudies.hive.title")}
              </h3>
            </div>
            <div className="[grid-area:visual]">
              <WhitelabelMockup />
            </div>
            <div className="[grid-area:body] self-start">
              <p className="type-lead max-w-[46ch]">
                {t("caseStudies.hive.summary")}
              </p>
              {/* Results: value first so the numbers lead, label underneath */}
              <dl className="mt-7 grid max-w-[30rem] grid-cols-2 gap-x-6 gap-y-2 border-t border-[var(--uw-line)] pt-6">
                {(["stat1", "stat2"] as const).map((k) => (
                  <div key={k} className="row-span-2 grid grid-rows-subgrid">
                    <dt className="uw-label row-start-2">{t(`caseStudies.hive.${k}.label`)}</dt>
                    <dd className="uw-metric row-start-1 self-end">{t(`caseStudies.hive.${k}.value`)}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8">
                <ReadMore label={t("caseStudies.readMore")} context={t("caseStudies.hive.title")} onClick={() => setOpenId("hive")} />
              </div>
            </div>
          </article>

          <hr className="my-14 border-0 border-t border-[var(--uw-line)] sm:my-16" />

          {/* Three stories in one row: visual, eyebrow, title, summary, link.
              Each card spans five shared (subgrid) rows, so frames, titles and
              links line up across columns. 3 columns wide, 2 mid, 1 on phones. */}
          <div className="grid gap-x-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
            {ROW.map(({ id, Visual, eyebrowKey, titleKey, summaryKey, linkKey }) => (
              <article
                key={id}
                aria-labelledby={`cs-${id}-title`}
                className="row-span-5 grid grid-rows-subgrid content-start pb-14 last:pb-0 md:pb-14 lg:pb-0"
              >
                <Visual />
                <p className="uw-label mt-6 text-[#0A5A60]">{t(eyebrowKey)}</p>
                <h3
                  id={`cs-${id}-title`}
                  className="type-title mt-2.5"
                >
                  {t(titleKey)}
                </h3>
                <p className="type-body mt-3">
                  <Emphasize text={t(summaryKey)} phrase={RESULT_PHRASE[id]?.[language]} />
                </p>
                <div className="mt-5 self-end">
                  <ReadMore label={t(linkKey)} context={t(titleKey)} onClick={() => setOpenId(id)} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Modal
        isOpen={open !== null}
        onClose={close}
        title={open ? t(open.titleKey) : ""}
        eyebrow={t("caseStudies.modal.label")}
        closeLabel={t("caseStudies.modal.close")}
        tags={open?.tags}
        metrics={open?.metrics?.map(
          (m): ModalMetric => ({ icon: m.icon, label: t(m.labelKey), value: t(m.valueKey) })
        )}
      >
        {open && <open.Body />}
      </Modal>
    </>
  )
}
