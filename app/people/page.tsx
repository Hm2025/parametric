import Link from 'next/link'
import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'
import { people } from '@/lib/people'

export default function PeoplePage() {
  return (
    <>
      <section className="relative -mt-[6rem] min-h-[70vh] overflow-hidden bg-navy px-[var(--side-padding)] pt-[6rem] lg:-mt-[8rem] lg:min-h-[72vh] lg:pt-[8rem]">
        <AnimatedSection className="absolute inset-0">
          <Image src="/images/people-hero.jpg" alt="Parametric team" fill priority className="object-cover object-center opacity-70" />
        </AnimatedSection>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(36,2,55,0.92)_0%,rgba(36,2,55,0.62)_52%,rgba(36,2,55,0.18)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(36,2,55,0.72)_0%,transparent_55%)]" />
        <div className="relative z-10 mx-auto flex min-h-[64vh] max-w-content flex-col justify-end pb-14 sm:pb-16 lg:min-h-[64vh] lg:pb-20">
          <AnimatedSection>
            <p className="small-title mb-5 text-[#FF9933]">People</p>
            <h1 className="max-w-[12ch] text-[clamp(3rem,6vw,6.5rem)] font-light leading-[0.96] tracking-[-0.055em] text-sand">
              Expertise shaped by experience.
            </h1>
            <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-sand/85 sm:text-xl">
              Senior professionals bringing legal, investigative, and strategic judgment to consequential decisions.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-[#fffdf8] px-[var(--side-padding)] py-20 text-navy lg:py-28">
        <div className="mx-auto max-w-[1459px]">
          <AnimatedSection>
            <div className="grid items-start gap-10 border-t border-navy/20 pt-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:pt-10">
              <h2 className="max-w-[12ch] text-[clamp(1.35rem,2vw,2rem)] font-semibold leading-[1.15] tracking-[-0.03em]">
                Senior judgment.<br />
                Multidisciplinary expertise.
              </h2>
              <p className="max-w-[48rem] text-[clamp(1.05rem,1.25vw,1.35rem)] leading-[1.55] text-navy/80">
                ParametricGC is led by a multidisciplinary team whose collective experience spans corporate investigations, legal practice, regulatory compliance, intelligence analysis, and strategic advisory. Our people combine investigative instinct with commercial and regulatory judgment, providing the confidence decision-makers need in complex, sensitive situations.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-sand pt-16 text-navy lg:pt-24">
        <div className="mx-auto max-w-content">
          <AnimatedSection><h2 className="small-title mb-12 border-b border-navy/20 pb-4 font-bold text-navy lg:mb-20">The Team</h2></AnimatedSection>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {people.slice(0, 6).map((member, index) => (
              <AnimatedSection key={member.slug} delay={index * 0.05} className="group">
                <Link href={`/people/${member.slug}`} className="block rounded-[1.25rem] border-[0.45rem] border-navy/20 bg-white transition-transform duration-300 hover:-translate-y-1">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[0.9rem] bg-navy/10">
                    <Image src={member.image} alt={member.name} fill className="h-full w-full object-cover transition duration-700 group-hover:scale-105" style={{ objectPosition: 'center 18%' }} />
                  </div>
                  <div className="flex min-h-[4.5rem] items-center justify-between gap-3 px-3 py-3 sm:px-4">
                    <div>
                      <h3 className="text-base font-medium leading-tight text-navy">{member.name}</h3>
                      <p className="mt-1 text-sm text-navy/60">{member.title}</p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy/10 text-navy transition-colors group-hover:bg-navy group-hover:text-white" aria-hidden="true"><span className="h-2 w-2 rotate-45 border-r border-t border-current" /></span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy px-[var(--side-padding)] py-16 text-sand lg:py-20">
        <div className="mx-auto flex max-w-[1459px] flex-col gap-8 border-t border-sand/20 pt-8 lg:flex-row lg:items-end lg:justify-between lg:pt-10">
          <p className="max-w-[18ch] text-[clamp(2.25rem,4vw,4.5rem)] font-light leading-[1.02] tracking-[-0.04em]">
            A focused team for complex situations.
          </p>
          <Link href="/contact" className="group inline-flex min-h-14 shrink-0 items-center justify-between gap-8 border border-[#FF9933] px-6 text-xs font-medium uppercase tracking-[0.12em] text-[#FF9933] transition-colors hover:bg-[#FF9933] hover:text-navy">
            Get in touch
            <span className="text-lg transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  )
}
