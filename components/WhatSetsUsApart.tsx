'use client'

import { useState } from 'react'

const qualities = [
  {
    number: '01',
    title: 'Established Expertise',
    text: 'Experience and institutional understanding built through complex assignments.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 5v38M5 24h38" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="13" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="4" fill="currentColor" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Senior-Led Delivery',
    text: 'Experienced professionals directly involved throughout each engagement.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="15" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path d="M11 41c1-9 6-14 13-14s12 5 13 14" stroke="currentColor" strokeWidth="1.5" />
        <path d="M18 15l4 4 8-8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Independence and Integrity',
    text: 'Impartial assessments and objective, evidence-led advice.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 5l14 6v9c0 10-5.7 18-14 23-8.3-5-14-13-14-23v-9l14-6Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M17 24l5 5 10-12" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Multidisciplinary Expertise',
    text: 'Complementary disciplines brought together to address complexity.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="17" cy="17" r="9" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="31" cy="17" r="9" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="24" cy="31" r="9" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    number: '05',
    title: 'Strategic Impact',
    text: 'Looking beyond immediate issues to strengthen organizations for the future.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M8 38V25M18 38V18M28 38V11M38 38V6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 42h36" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
]

export default function WhatSetsUsApart() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="relative isolate overflow-hidden bg-[#250238] px-[var(--side-padding)] py-16 text-white sm:py-20 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#FF9933]/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-36 -right-20 h-[26rem] w-[26rem] rounded-full bg-[#9a6bb2]/25 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-col gap-8 border-b border-white/20 pb-8 sm:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="small-title mb-4 text-[#FF9933]">Our Difference</p>
            <h2 className="max-w-[12em] text-[clamp(2.25rem,4vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-white">
              What Sets ParametricGC Apart
            </h2>
          </div>
          <p className="max-w-[35rem] text-[clamp(1.05rem,1.25vw,1.25rem)] leading-[1.65] text-white/75 lg:text-right">
            Five qualities that shape how we work and the value we bring.
          </p>
        </div>

        <div className="grid border-t border-white/20 sm:grid-cols-2 lg:grid-cols-5">
          {qualities.map((quality, index) => {
            const isActive = activeIndex === index

            return (
              <button
                key={quality.title}
                type="button"
                onClick={() => setActiveIndex(isActive ? -1 : index)}
                className={`group relative min-h-[290px] border-b border-white/15 p-6 text-left transition-all duration-500 sm:p-7 lg:min-h-[360px] lg:border-b-0 lg:border-r lg:p-8 ${
                  isActive
                    ? 'bg-[#fff7e6] text-[#250238] shadow-[0_22px_50px_rgba(0,0,0,0.24)]'
                    : 'bg-white/5 text-white hover:bg-white/10'
                } ${index === 0 ? 'sm:border-l lg:border-l' : ''}`}
                aria-expanded={isActive}
              >
                <div
                  className={`mb-10 h-12 w-12 transition-all duration-500 lg:h-14 lg:w-14 ${
                    isActive ? 'scale-110 text-[#FF9933]' : 'text-white/55 group-hover:text-[#FF9933]'
                  }`}
                >
                  {quality.icon}
                </div>

                <span
                  className={`mb-4 block text-xs font-semibold uppercase tracking-[0.16em] ${
                    isActive ? 'text-[#FF9933]' : 'text-white/50'
                  }`}
                >
                  {quality.number}
                </span>

                <h3 className="max-w-[12em] text-[clamp(1.25rem,1.5vw,1.6rem)] font-semibold leading-[1.12] tracking-[-0.035em]">
                  {quality.title}
                </h3>

                <div
                  className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ${
                    isActive ? 'mt-5 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <p className={`overflow-hidden text-[0.95rem] leading-[1.55] ${isActive ? 'text-[#250238]/75' : 'text-white/75'}`}>
                    {quality.text}
                  </p>
                </div>

                <span
                  className={`absolute bottom-6 right-6 flex h-9 w-9 items-center justify-center rounded-full border text-xl transition-all duration-300 sm:bottom-7 sm:right-7 lg:bottom-8 lg:right-8 ${
                    isActive
                      ? 'rotate-45 border-[#FF9933] text-[#FF9933]'
                      : 'border-white/25 text-white group-hover:border-[#FF9933] group-hover:text-[#FF9933]'
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
