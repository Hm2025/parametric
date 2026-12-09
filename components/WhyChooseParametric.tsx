'use client'

import { useState } from 'react'

const strengths = [
  {
    title: 'Established Expertise',
    description:
      'A proven track record and deep understanding of complex institutional environments give clients confidence in our ability to handle sensitive and demanding assignments.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 5v38M5 24h38" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="13" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="4" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'Senior-Led Delivery',
    description:
      'Experienced practitioners remain directly involved throughout each engagement, giving clients access to senior expertise, continuity and sound judgement at every stage.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="15" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path d="M11 41c1-9 6-14 13-14s12 5 13 14" stroke="currentColor" strokeWidth="1.5" />
        <path d="M18 15l4 4 8-8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: 'Independence and Integrity',
    description:
      'We bring an impartial perspective to every assignment, ensuring our findings and advice are objective, evidence-led and free from predetermined conclusions.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 5l14 6v9c0 10-5.7 18-14 23-8.3-5-14-13-14-23v-9l14-6Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M17 24l5 5 10-12" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: 'Multidisciplinary Expertise',
    description:
      'We bring together complementary expertise across law, investigations, forensic accounting, compliance and strategic advisory to address complex challenges from multiple perspectives.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="17" cy="17" r="9" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="31" cy="17" r="9" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="24" cy="31" r="9" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: 'Strategic Impact',
    description:
      'We look beyond immediate concerns to identify underlying issues, recommend practical improvements and help organisations build stronger governance, processes and capabilities.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M8 38V25M18 38V18M28 38V11M38 38V6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 42h36" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
]

export default function WhyChooseParametric() {
  const [activeIndex, setActiveIndex] = useState(-1)

  return (
    <section className="why-choose-section relative isolate overflow-hidden bg-[#fff7e6] px-[var(--side-padding)] py-16 text-[#250238] sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 h-[360px] w-[360px] rounded-full bg-[#FF9933]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -left-24 h-[380px] w-[380px] rounded-full bg-[#6e3a84]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-col gap-6 border-b border-[#250238]/15 pb-8 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="small-title mb-4 text-[#250238]/60">Why Parametric</p>
            <h2 className="max-w-[13em] text-[clamp(2.25rem,4vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
              <span className="block">Why Organisations Choose</span>
              <span className="block text-[#6e3a84]">Parametric Global Consulting</span>
            </h2>
          </div>
          <p className="small-title text-[#250238]/55 lg:pb-2">Select a quality to explore</p>
        </div>

        <div className="grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {strengths.map((strength, index) => {
            const isActive = activeIndex === index
            const titleId = `why-choose-title-${index}`
            const panelId = `why-choose-panel-${index}`

            return (
              <article
                key={strength.title}
                className={`overflow-hidden rounded-[20px] border transition-all duration-300 ${
                  isActive
                    ? 'border-[#250238] bg-[#250238] text-white shadow-[0_20px_45px_rgba(37,2,56,0.2)]'
                    : 'border-[#250238]/10 bg-white/75 text-[#250238] hover:-translate-y-1 hover:border-[#FF9933]/60 hover:bg-white hover:shadow-[0_16px_36px_rgba(37,2,56,0.1)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isActive ? -1 : index)}
                  className="group flex min-h-[220px] w-full flex-col items-start p-6 text-left sm:min-h-[235px]"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                >
                  <span className="flex w-full items-center justify-between">
                    <span
                      className={`text-xs font-semibold tracking-[0.16em] ${
                        isActive ? 'text-[#FF9933]' : 'text-[#250238]/45'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-300 ${
                        isActive
                          ? 'bg-[#FF9933] text-[#250238]'
                          : 'bg-[#f4edf6] text-[#6e3a84] group-hover:bg-[#250238] group-hover:text-white'
                      }`}
                    >
                      <span className="h-7 w-7">{strength.icon}</span>
                    </span>
                  </span>

                  <span
                    id={titleId}
                    role="heading"
                    aria-level={3}
                    className="mt-7 max-w-[14em] text-[clamp(1.2rem,1.4vw,1.5rem)] font-semibold leading-[1.12] tracking-[-0.035em]"
                  >
                    {strength.title}
                  </span>

                  <span className="mt-auto flex w-full items-center justify-between pt-7">
                    <span
                      className={`small-title ${
                        isActive ? 'text-white/65' : 'text-[#250238]/55'
                      }`}
                    >
                      {isActive ? 'Close details' : 'Explore details'}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 items-center justify-center rounded-full border text-xl transition-all duration-300 ${
                        isActive
                          ? 'rotate-45 border-[#FF9933] text-[#FF9933]'
                          : 'border-[#250238]/20 text-[#250238]'
                      }`}
                    >
                      +
                    </span>
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={titleId}
                  aria-hidden={!isActive}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                    isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="why-choose-description border-t border-white/15 px-6 pb-6 pt-5 text-white/80">
                      {strength.description}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
