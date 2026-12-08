import AnimatedSection from '@/components/AnimatedSection'
import NewsCards from '@/components/NewsCards'
import ServicesSection from '@/components/ServicesSection'
import TestimonialsCarousel from '@/components/TestimonialsCarousel'
import WhatSetsUsApart from '@/components/WhatSetsUsApart'
import { getPublishedNews } from '@/sanity/lib/queries'

export const revalidate = 3600

export default async function Home() {
  const featuredArticles = (await getPublishedNews()).slice(0, 3)

  return (
    <>
      <section className="relative -mt-[6rem] min-h-screen overflow-hidden bg-navy px-[var(--side-padding)] pt-[6rem] lg:-mt-[8rem] lg:min-h-screen lg:pt-[8rem]">
        <video autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover object-center opacity-90 scale-[1.08] motion-safe:animate-[slow-pan_20s_ease-in-out_infinite_alternate]">
          <source src="/herosection.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,153,51,0.18),_transparent_32%),linear-gradient(90deg,rgba(37,2,56,0.72),rgba(37,2,56,0.52),rgba(37,2,56,0.78))]" />
        <div className="cloud cloud-two" />
        <div className="cloud cloud-three" />
        <div className="hero-orb left-[-10%] top-[12%] h-72 w-72 bg-[#ff9b4d]/20 blur-3xl" />
        <div className="hero-orb right-[-8%] bottom-[7%] h-80 w-80 bg-[#ffd5a2]/15 blur-3xl" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] max-w-content items-center justify-center lg:min-h-[calc(100vh-8rem)]">
          <AnimatedSection className="w-full">
            <h1 className="mx-auto text-center text-white transition-transform duration-700 hover:scale-[1.01]" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 400, fontStyle: 'normal', fontSize: '80px', lineHeight: '112%', letterSpacing: '-0.01em', textAlign: 'center' }}>
              <span className="block">Independent expertise and Clarity for the decisions that matter</span>
            </h1>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-white px-[var(--side-padding)] pb-20 pt-12 text-[#250238] sm:pb-20 sm:pt-16 2xl:min-h-[799px] 2xl:pb-[86px] 2xl:pt-0">
        <div className="mx-auto max-w-[1459px] 2xl:pt-[86px]">
          <div className="mb-8 sm:mb-10 2xl:mb-[31px]">
            <h2 className="mb-5 pl-0 text-[clamp(1.1rem,1.6vw,1.875rem)] font-semibold uppercase leading-[1.117] tracking-[-0.05em] 2xl:mb-[30px] 2xl:pl-[18px] 2xl:text-[30px]">
              About Us
            </h2>
            <div className="h-px w-full bg-[#ff6501]" />
          </div>

          <div className="grid min-w-0 items-start gap-8 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-10 2xl:grid-cols-[363px_480px_478px] 2xl:justify-between 2xl:gap-0 2xl:pl-[18px] 2xl:pt-[47px]">
            <AnimatedSection className="min-w-0 lg:col-span-2 2xl:col-span-1">
              <h3 className="m-0 max-w-[363px] text-[clamp(2rem,2.08vw,2.5rem)] font-normal leading-[1.35] tracking-[0.02em] text-[#250238] 2xl:text-[40px]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                <span className="block">Independent judgement.</span>
                <span className="block">Multidisciplinary expertise.</span>
              </h3>
            </AnimatedSection>

            <AnimatedSection delay={0.15} className="min-w-0">
              <div className="grid gap-8 2xl:gap-[68px]">
                <p className="m-0 text-left text-[clamp(1rem,1.05vw,1.25rem)] leading-[1.45] tracking-[0.02em] 2xl:text-[20px]">
                  In an era of heightened regulatory scrutiny, complex cross-border exposure and growing demands for corporate accountability, organisational decisions carry significant consequences. Parametric GC works alongside general counsel, boards and senior compliance leaders to navigate these complex and sensitive situations. We provide independent investigations, strategic advice and specialist advisory support across financial fraud, corporate misconduct, governance and organisational risk.
                </p>
                <p className="m-0 text-left text-[clamp(1rem,1.05vw,1.25rem)] leading-[1.45] tracking-[0.02em] 2xl:hidden">
                  Our approach brings together expertise across law, investigations, forensic accounting, compliance, and strategic advisory. This multidisciplinary perspective allows us to look beyond the immediate issue, understand the wider organizational context, and provide objective findings and practical advice that support sound, defensible decisions.
                </p>
                <p className="m-0 hidden text-left text-[20px] leading-[1.45] tracking-[0.02em] 2xl:block">
                  Our approach brings together expertise across law, investigations, forensic accounting, compliance, and strategic advisory. This multidisciplinary perspective allows us to look beyond the immediate issue, understand the wider organizational context, and provide objective findings and practical advice that support sound, defensible decisions.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2} className="min-w-0">
              <div className="grid gap-8 2xl:gap-[68px]">
                <p className="m-0 text-left text-[clamp(1rem,1.05vw,1.25rem)] leading-[1.45] tracking-[0.02em] 2xl:hidden">
                  We combine this depth of expertise with an agile, responsive approach to delivery. Our deliberately senior-led model ensures experienced professionals remain closely involved throughout each engagement, adapting to the needs and complexities of the assignment while maintaining the highest standards of professional integrity, discretion and evidentiary rigour.
                </p>
                <p className="m-0 text-left text-[clamp(1rem,1.05vw,1.25rem)] leading-[1.45] tracking-[0.02em] 2xl:hidden">
                  Whether establishing the facts, advising on a complex issue, or supporting organizational improvement, our focus is on helping clients address challenges effectively and strengthen their organizational resilience.
                </p>
                <p className="m-0 hidden text-left text-[20px] leading-[1.45] tracking-[0.02em] 2xl:block">
                  We combine this depth of expertise with an agile, responsive approach to delivery. Our deliberately senior-led model ensures experienced professionals remain closely involved throughout each engagement, adapting to the needs and complexities of the assignment while maintaining the highest standards of professional integrity, discretion and evidentiary rigour.
                </p>
                <p className="m-0 hidden text-left text-[20px] leading-[1.45] tracking-[0.02em] 2xl:block">
                  Whether establishing the facts, advising on a complex issue, or supporting organizational improvement, our focus is on helping clients address challenges effectively and strengthen their organizational resilience.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <ServicesSection />

      <TestimonialsCarousel />

      <WhatSetsUsApart />

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#f4d0b1] via-[#ead7e7] to-[#c8c8e5] px-[var(--side-padding)] py-[clamp(3.25rem,5vw,5.75rem)]">
        <div aria-hidden="true" className="pointer-events-none absolute -left-28 -top-20 h-[26rem] w-[26rem] rounded-full bg-[#FF9933]/25 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full bg-[#6e3a84]/20 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-[1526px]">
          <AnimatedSection className="mb-8 sm:mb-10">
            <h2 className="mb-5 px-4 text-[clamp(1.45rem,1.7vw,2rem)] font-semibold uppercase leading-tight tracking-[0.02em] text-[#250238]">
              News &amp; Briefings
            </h2>
            <div className="h-px w-full bg-[#ff6a1a]" />
          </AnimatedSection>

          <NewsCards articles={featuredArticles} showImages />
        </div>
      </section>
    </>
  )
}
