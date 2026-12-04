'use client'

import { useState } from 'react'

const principles = [
  {
    number: '01',
    title: 'Understand the context',
    text: 'We move quickly to understand the circumstances, identify the issues that matter, and clarify the decisions that need to be made.',
  },
  {
    number: '02',
    title: 'Apply experienced judgment',
    text: 'Senior practitioners remain closely involved throughout each engagement, bringing depth of attention and the right combination of expertise.',
  },
  {
    number: '03',
    title: 'Look beyond the immediate issue',
    text: 'We examine the wider organisational context, underlying weaknesses, and practical opportunities for meaningful action.',
  },
  {
    number: '04',
    title: 'Deliver durable outcomes',
    text: 'Where appropriate, we strengthen governance, improve processes, and build capability beyond establishing what happened.',
  },
]

export default function OurApproach() {
  const [activeIndex, setActiveIndex] = useState(0)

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

            <div className="mt-9 space-y-5 max-w-[37rem] text-[clamp(1rem,1.15vw,1.15rem)] leading-[1.65] text-white/75">
              <p>
                We take a considered, context-led approach to each assignment, recognizing that complex organizational challenges rarely have straightforward answers. Our teams work quickly to understand the circumstances, identify the issues that matter, and bring the right combination of expertise to bear.
              </p>
              <p>
                Our senior-led model ensures experienced practitioners remain closely involved throughout each engagement. Combined with agile, responsive delivery, this allows us to provide focused support, adapt to changing circumstances, and maintain the depth of attention each assignment demands.
              </p>
            </div>
          </div>

          <div className="border-t border-white/15">
            {principles.map((principle, index) => {
              const isActive = activeIndex === index

              return (
                <button
                  key={principle.title}
                  type="button"
                  onClick={() => setActiveIndex(isActive ? -1 : index)}
                  className="group grid w-full grid-cols-[44px_minmax(0,1fr)_44px] items-center gap-4 border-b border-white/15 py-6 text-left sm:grid-cols-[64px_minmax(0,1fr)_44px] sm:py-8"
                  aria-expanded={isActive}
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
              )
            })}
          </div>
        </div>

        <div className="mt-12 overflow-hidden border-t border-white/15 pt-8 sm:mt-16 lg:mt-20">
          <div
            key={activeIndex}
            className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16"
          >
            <div className="hidden lg:block" />
            <p className="animate-[approach-fade_450ms_cubic-bezier(0.16,1,0.3,1)_both] max-w-[46rem] text-[clamp(1.05rem,1.25vw,1.25rem)] leading-[1.65] text-white/85">
              {activeIndex >= 0
                ? principles[activeIndex].text
                : 'Select a principle to explore how we approach complex assignments.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
