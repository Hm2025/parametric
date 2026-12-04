'use client'

import { useEffect, useRef, useState } from 'react'

const testimonials = [
  {
    quote:
      "Parametric Global Consulting provided its expertise to produce a high quality internal investigations manual for us, based upon best practice. We were grateful for Parametric’s – and Lloydette’s – ability to work with multiple stakeholders across our organisation to develop something that fits our structure and our global operations. I am happy to recommend Parametric Global Consulting for policy work and would welcome working with them again should opportunities arise.",
    name: 'Senior Director',
    role: 'Head of Ethics and Business Conduct',
  },
  {
    quote:
      'Lloydette spoke for us at the Combatting Public Sector Fraud virtual event 2021, and was a delight to work with. Her knowledge and professionalism helped in making this event a success, and we would be delighted to work with her again in the future.',
    name: 'Senior Content Development Manager',
  },
  {
    quote:
      "Her comprehensive understanding, practical insights, and real-world examples captivated the audience. As a respected expert in her field, Ms Mai-Barrow's commitment to combating corruption extended beyond her legal career, exemplified by her involvement in capacity building programs and her dedication to promoting transparency and ethical practices. Her eloquence and ability to convey complex concepts with clarity made her a valuable contributor to the discourse on strengthening the fight against corruption.",
    name: 'Dalibor Fadrný',
    role: 'Head of Anti-Corruption Unit, Ministry of Justice of the Czech Republic',
  },
  {
    quote:
      'Parametric Global Consulting and its team provided fast responses and comprehensive advice during several complex investigations arising from staff complaints and whistleblower allegations. Operating within a global organisation context, they quickly mastered the governance framework details, the issues and managed the investigations efficiently and effectively.',
    name: 'Public International Organisation',
  },
]

export default function TestimonialsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return

    const card = track.querySelector<HTMLElement>('article')
    const distance = card ? card.offsetWidth + 24 : 440
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5
    const atStart = track.scrollLeft <= 5

    if (direction === 1 && atEnd) {
      track.scrollTo({ left: 0, behavior: 'smooth' })
    } else if (direction === -1 && atStart) {
      track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' })
    } else {
      track.scrollBy({ left: distance * direction, behavior: 'smooth' })
    }
  }

  useEffect(() => {
    const timer = window.setInterval(() => scrollByCard(1), 5500)

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const updateActive = () => {
      const card = track.querySelector<HTMLElement>('article')
      if (!card) return
      const cardWidth = card.offsetWidth + 24
      setActiveIndex(Math.round(track.scrollLeft / cardWidth) % testimonials.length)
    }

    track.addEventListener('scroll', updateActive, { passive: true })
    return () => track.removeEventListener('scroll', updateActive)
  }, [])

  const goTo = (nextIndex: number) => {
    const track = trackRef.current
    const card = track?.querySelector<HTMLElement>('article')
    if (!track || !card) return
    track.scrollTo({ left: nextIndex * (card.offsetWidth + 24), behavior: 'smooth' })
  }

  return (
    <section className="overflow-hidden bg-[#fff7e6] px-[var(--side-padding)] py-14 text-[#250238] sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end sm:mb-10">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#250238]/70">
              Client Testimonials
            </p>
            <h2 className="max-w-[14em] text-[clamp(2.15rem,3vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
              Trusted in consequential moments.
            </h2>
          </div>
          <div className="flex shrink-0 gap-3 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#250238]/20 bg-white text-2xl transition hover:border-[#250238] hover:bg-[#250238] hover:text-white"
            >
              <span aria-hidden="true">‹</span>
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#250238]/20 bg-white text-2xl transition hover:border-[#250238] hover:bg-[#250238] hover:text-white"
            >
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
            {testimonials.map((testimonial, cardIndex) => (
              <article
                key={`${testimonial.name}-${cardIndex}`}
                className="relative flex min-h-[390px] w-full shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[20px] border border-[#250238]/10 bg-white px-6 py-7 shadow-[0_18px_50px_rgba(36,2,55,0.08)] sm:min-h-[320px] sm:px-10 sm:py-9 lg:min-h-[300px] lg:px-14 lg:py-10"
              >
                <span aria-hidden="true" className="absolute right-8 top-4 font-serif text-[7rem] leading-none text-[#FF9933]/20">“</span>
                <blockquote className="relative max-w-[1120px] pr-2 text-[clamp(0.95rem,1.1vw,1.25rem)] leading-[1.48] text-[#250238] sm:pr-8">
                  {testimonial.quote}
                </blockquote>
                <footer className="relative mt-8 flex items-center gap-4 border-t border-[#250238]/10 pt-5">
                  <span className="h-10 w-1 shrink-0 bg-[#FF9933]" />
                  {testimonial.role ? (
                    <>
                      <div>
                        <p className="font-semibold text-[#250238]">{testimonial.name}</p>
                        <p className="mt-1 text-sm text-[#250238]/65">{testimonial.role}</p>
                      </div>
                    </>
                  ) : (
                    <p className="font-semibold text-[#250238]">— {testimonial.name}</p>
                  )}
                </footer>
              </article>
            ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          {testimonials.map((testimonial, dotIndex) => (
            <button
              key={testimonial.name}
              type="button"
              onClick={() => goTo(dotIndex)}
              aria-label={`Show testimonial ${dotIndex + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === dotIndex
                  ? 'w-8 bg-[#FF9933]'
                  : 'w-2 bg-[#250238]/20 hover:bg-[#250238]/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
