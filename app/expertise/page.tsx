import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'
import ServiceDisciplines from '@/components/ServiceDisciplines'
import WhenOrganisationsNeedUs from '@/components/WhenOrganisationsNeedUs'
import OurApproach from '@/components/OurApproach'
import WhatSetsUsApart from '@/components/WhatSetsUsApart'
import DiscussYourNeeds from '@/components/DiscussYourNeeds'

export default function ExpertiseIndexPage() {
  return (
    <>
      <section className="relative -mt-[6rem] min-h-[48vh] overflow-hidden bg-navy px-[var(--side-padding)] pt-[6rem] lg:-mt-[8rem] lg:min-h-[54vh] lg:pt-[8rem]">
        <AnimatedSection className="absolute inset-0">
          <Image
            src="/images/bg1-1.avif"
            alt="Parametric professional services"
            fill
            priority
            suppressHydrationWarning
            className="object-cover opacity-55"
          />
        </AnimatedSection>
        <div className="absolute inset-0 bg-navy/65" />
        <div className="relative z-10 mx-auto flex min-h-[36vh] max-w-content items-end pb-16 lg:pb-24">
          <AnimatedSection delay={1.8}>
            <p className="small-title mb-5 text-white/70">Our Services</p>
            <h1 className="h1-display max-w-[11em] text-sand">Multidisciplinary expertise for high-consequence decisions</h1>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-[#250238] pt-16 text-white lg:pt-24">
        <div className="mx-auto max-w-content">
          <div className="border-t border-[var(--border-color)] pt-8 lg:pt-10">
            <AnimatedSection>
              <h2 className="small-title mb-12 border-b border-[var(--border-color)] pb-4 font-bold text-white lg:mb-20">Services</h2>
            </AnimatedSection>
            <AnimatedSection className="mb-14 max-w-4xl lg:mb-20">
              <p className="text-white" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300, fontStyle: 'normal', fontSize: '20px', lineHeight: '1.6', letterSpacing: '0.01em', margin: 0 }}>ParametricGC brings together four interconnected disciplines that help organizations move from uncertainty to informed, defensible action. Each discipline can be engaged independently, while drawing on the insight and expertise of the others where needed.</p>
            </AnimatedSection>
            <ServiceDisciplines />
          </div>
        </div>
      </section>

      <WhenOrganisationsNeedUs />
      <OurApproach />
      <WhatSetsUsApart />
      <DiscussYourNeeds />
    </>
  )
}
