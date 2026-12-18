'use client'

import Image from 'next/image'
import { useState } from 'react'

const needs = [
  {
    title: 'Regulatory and Legal Challenges',
    text: 'Navigating regulatory scrutiny, criminal investigations, and significant compliance exposure.',
  },
  {
    title: 'Sensitive Allegations',
    text: 'Addressing misconduct, financial impropriety, and investigations involving senior stakeholders.',
  },
  {
    title: 'Organizational Crises',
    text: 'Responding to material threats that put operations, reputation, or leadership under pressure.',
  },
  {
    title: 'Leadership and Governance Challenges',
    text: 'Supporting boards and executives facing difficult decisions, organizational change, or weaknesses in oversight.',
  },
]

export default function WhenOrganisationsNeedUs() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="overflow-hidden bg-white px-[var(--side-padding)] py-16 text-[#250238] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 border-b border-[#250238]/15 pb-6 lg:mb-14">
          <p className="small-title mb-4 text-[#250238]/55">Our Expertise</p>
          <h2 className="max-w-[12em] text-[clamp(2.25rem,4vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
            When Organizations<br />Need Us
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="max-w-[34rem] text-[clamp(1.05rem,1.25vw,1.25rem)] leading-[1.65] text-[#250238]/75">
              We support organizations when complex issues, sensitive allegations, and critical decisions demand independent expertise and experienced judgment.
            </p>
            <div className="relative mt-8 aspect-[4/3] max-w-[34rem] overflow-hidden">
              <Image
                src="/images/Strategic-Consulting-Services-1.webp"
                alt="Professionals in a strategic consulting meeting"
                fill
                sizes="(min-width: 1024px) 31vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="border-t border-[#250238]/15">
            {needs.map((need, index) => {
              const isActive = activeIndex === index

              return (
                <div
                  key={need.title}
                  className={`border-b border-[#250238]/15 transition-colors duration-300 ${
                    isActive ? 'bg-[#fff7e6]' : 'bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(isActive ? -1 : index)}
                    className="group flex w-full items-center gap-5 px-0 py-7 text-left sm:gap-7 sm:px-6 lg:py-8"
                    aria-expanded={isActive}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition-all duration-300 sm:h-12 sm:w-12 ${
                        isActive
                          ? 'border-[#FF9933] bg-[#FF9933] text-[#250238]'
                          : 'border-[#250238]/20 text-[#250238]/55 group-hover:border-[#250238] group-hover:text-[#250238]'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span className="min-w-0 flex-1 text-[clamp(1.25rem,1.8vw,1.85rem)] font-semibold leading-[1.18] tracking-[-0.025em]">
                      {need.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-2xl leading-none transition-all duration-300 ${
                        isActive
                          ? 'rotate-45 border-[#250238] bg-[#250238] text-white'
                          : 'border-[#250238]/20 text-[#250238] group-hover:border-[#250238]'
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                      isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-7 pl-[64px] pr-14 sm:pb-8 sm:pl-[76px] sm:pr-20">
                        <p className="max-w-[42rem] text-[clamp(1rem,1.15vw,1.15rem)] leading-[1.65] text-[#250238]/75">
                          {need.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
