'use client'

import { useEffect, useRef, useState } from 'react'

const disciplines = [
  {
    title: 'Investigations',
    description:
      'We conduct independent investigations and inquiries into allegations of fraud, financial misconduct, corruption, and other sensitive organizational issues. Our practitioners combine backgrounds in economic crime law, law enforcement, and forensic accounting to examine evidence, engage relevant stakeholders, and establish the facts to support credible, defensible findings.',
  },
  {
    title: 'Governance',
    description:
      'We help organizations assess and strengthen the frameworks, controls, and processes designed to promote accountability and prevent misconduct. This includes reviewing governance structures, compliance programs, internal policies, and speak-up procedures against relevant legal and regulatory requirements, identifying weaknesses, and recommending practical improvements.',
  },
  {
    title: 'Advisory',
    description:
      'We provide independent advice and strategic support to organizations navigating complex criminal, regulatory, financial, and reputational challenges. Drawing on experience across investigations, law enforcement, regulatory environments, and organisational leadership, we help decision-makers understand their options, assess wider implications, and determine appropriate responses.',
  },
  {
    title: 'Training',
    description:
      'We design and deliver practical, interactive training programs that strengthen investigative, compliance, and governance capabilities. From developing investigative skills to equipping compliance professionals with the knowledge to manage emerging risks, our programs are tailored to the needs and operating realities of each organization.',
  },
]

export default function ServiceDisciplines() {
  const sectionRef = useRef<HTMLElement>(null)
  const rowRefs = useRef<(HTMLDivElement | null)[]>([])
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const section = sectionRef.current
      if (!section) return

      const rect = section.getBoundingClientRect()
      const start = rect.top - window.innerHeight * 0.45
      const end = rect.bottom - window.innerHeight * 0.55
      const distance = end - start
      const nextProgress = distance > 0 ? Math.min(1, Math.max(0, -start / distance)) : 0
      setProgress(nextProgress)
      setActiveIndex(Math.min(disciplines.length - 1, Math.round(nextProgress * (disciplines.length - 1))))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const selectDiscipline = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index))
    rowRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <section ref={sectionRef} className="border-t border-white/20 pt-10">
      <h2 className="max-w-[12em] text-[clamp(2.25rem,4vw,4.5rem)] font-light leading-[1.02] tracking-[-0.04em] text-white">
        One Organisation.
        <br />
        <span className="text-[#FF9933]">Four interconnected disciplines.</span>
      </h2>

      <div className="sticky top-24 z-20 mt-14 mb-10 bg-[#250238] py-5 sm:mt-16">
        <div className="relative grid grid-cols-4">
          <div className="absolute left-[12.5%] right-[12.5%] top-[22px] h-px bg-white/20" />
          <div
            className="absolute left-[12.5%] top-[22px] h-px origin-left bg-[#FF9933] transition-transform duration-300"
            style={{ width: '75%', transform: `scaleX(${progress})` }}
          />

          {disciplines.map((discipline, index) => (
            <button
              key={discipline.title}
              type="button"
              onClick={() => selectDiscipline(index)}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all duration-300 ${
                  index <= activeIndex
                    ? 'border-[#FF9933] bg-[#FF9933] text-[#250238]'
                    : 'border-white/35 bg-[#250238] text-white/60'
                }`}
              >
                {index + 1}
              </span>
              <span
                className={`mt-4 max-w-[8rem] text-xs font-semibold uppercase leading-tight tracking-[0.08em] transition-colors sm:text-sm ${
                  index === activeIndex ? 'text-[#FF9933]' : 'text-white/55'
                }`}
              >
                {discipline.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        {disciplines.map((discipline, index) => (
          <div
            key={discipline.title}
            ref={(node) => {
              rowRefs.current[index] = node
            }}
            className="border-t border-white/15 py-8 sm:py-10"
          >
            <button
              type="button"
              onClick={() => setOpenIndex((current) => (current === index ? null : index))}
              className="grid w-full grid-cols-[46px_minmax(0,1fr)_44px] items-center gap-4 text-left sm:grid-cols-[64px_minmax(0,1fr)_44px]"
              aria-expanded={openIndex === index}
            >
              <span className="text-sm font-semibold text-[#FF9933]">0{index + 1}</span>
              <span className="text-[clamp(1.75rem,3vw,3.25rem)] font-light leading-tight text-white">
                {discipline.title}
              </span>
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-2xl transition-all duration-300 ${
                  openIndex === index ? 'rotate-45 border-[#FF9933] text-[#FF9933]' : 'text-white'
                }`}
                aria-hidden="true"
              >
                +
              </span>
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                openIndex === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="grid gap-6 pt-6 sm:pl-[64px] lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
                  <p className="text-[clamp(1rem,1.35vw,1.25rem)] leading-[1.65] text-white/85">
                    {discipline.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(null)}
                    className="h-fit justify-self-start border-b border-[#FF9933] pb-1 text-sm font-semibold uppercase tracking-[0.08em] text-[#FF9933]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>

            {openIndex !== index && (
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                className="mt-4 border-b border-[#FF9933] pb-1 text-sm font-semibold text-[#FF9933] sm:ml-[64px]"
              >
                Read more…
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
