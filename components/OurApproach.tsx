'use client'

import { useState } from 'react'

const principles = [
  {
    number: '01',
    title: 'Understand the context',
    text: 'We take time to understand the circumstances, organisational dynamics and wider implications of each assignment. This helps us identify what matters and determine the right approach.',
  },
  {
    number: '02',
    title: 'Apply experienced judgment',
    text: 'Our senior practitioners bring independent thinking, sound judgement, and direct experience to every engagement. They remain closely involved, adapting their approach to the demands of each assignment.',
  },
  {
    number: '03',
    title: 'Look beyond the immediate issue',
    text: 'We examine the wider organizational factors, underlying weaknesses, and risks surrounding each issue. This helps clients see the full picture and identify what needs to change.',
  },
  {
    number: '04',
    title: 'Deliver durable outcomes',
    text: 'We translate findings and advice into clear, actionable recommendations. Where appropriate, we help strengthen governance, improve processes, and build organizational capability.',
  },
]

export default function OurApproach() {
  const [activeIndex, setActiveIndex] = useState(-1)

  return (
    <section className="relative isolate overflow-hidden bg-[#250238] px-[var(--side-padding)] py-16 text-white sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full border border-[#FF9933]/20"
      />
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-16 h-[280px] w-[280px] rounded-full border border-[#FF9933]/25"
      />

      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div>
            <p className="small-title mb-5 text-[#FF9933]">Our Approach</p>
            <h2 className="max-w-[10em] text-[clamp(2.5rem,4.5vw,5.25rem)] font-light leading-[0.98] tracking-[-0.055em]">
              Independent thinking.
              <span className="block text-[#FF9933]">Experienced delivery.</span>
            </h2>

          </div>

          <div className="border-t border-white/15">
            {principles.map((principle, index) => {
              const isActive = activeIndex === index
              const panelId = `approach-principle-panel-${index}`

              return (
                <div key={principle.title} className="border-b border-white/15">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(isActive ? -1 : index)}
                    className="group grid w-full grid-cols-[44px_minmax(0,1fr)_44px] items-center gap-4 py-6 text-left sm:grid-cols-[64px_minmax(0,1fr)_44px] sm:py-8"
                    aria-expanded={isActive}
                    aria-controls={panelId}
                  >
                    <span
                      className={`text-sm font-semibold transition-colors duration-300 ${
                        isActive ? 'text-[#FF9933]' : 'text-white/35 group-hover:text-white/70'
                      }`}
                    >
                      {principle.number}
                    </span>
                    <span className="text-[clamp(1.35rem,2vw,2.25rem)] font-light leading-[1.08] tracking-[-0.035em]">
                      {principle.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-11 w-11 items-center justify-center rounded-full border text-2xl transition-all duration-300 ${
                        isActive
                          ? 'rotate-45 border-[#FF9933] bg-[#FF9933] text-[#250238]'
                          : 'border-white/20 text-white group-hover:border-[#FF9933] group-hover:text-[#FF9933]'
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                      isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                    aria-hidden={!isActive}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[46rem] pb-6 pl-[60px] pr-14 text-[clamp(1.05rem,1.25vw,1.25rem)] leading-[1.65] text-white/85 sm:pb-8 sm:pl-[80px]">
                        {principle.text}
                      </p>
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
