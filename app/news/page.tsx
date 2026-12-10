import AnimatedSection from '@/components/AnimatedSection'
import NewsList from '@/components/NewsList'
import { getPublishedNews } from '@/sanity/lib/queries'

export const revalidate = 3600

export default async function NewsPage() {
  const articles = await getPublishedNews()

  return (
    <>
      <section className="relative -mt-[8rem] overflow-hidden bg-navy px-[var(--side-padding)] pb-16 pt-[10rem] text-sand sm:pb-20 lg:pb-24 lg:pt-[13rem]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-32 h-[34rem] w-[34rem] rounded-full border border-sand/10 sm:-right-20 sm:-top-44 sm:h-[44rem] sm:w-[44rem]">
          <div className="absolute inset-12 rounded-full border border-sand/10" />
          <div className="absolute inset-28 rounded-full border border-sand/10" />
          <div className="absolute inset-44 rounded-full border border-sand/10" />
        </div>

        <div className="relative mx-auto grid w-full max-w-content items-end gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <AnimatedSection>
            <p className="small-title mb-6 text-gold">Ideas, analysis &amp; perspectives</p>
            <h1 className="max-w-[12ch] text-[clamp(3.2rem,7.2vw,7.25rem)] font-bold leading-[0.94] tracking-[-0.055em] text-white">
              News &amp; Briefings
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="border-l border-sand/20 pl-6 sm:pl-8 lg:mb-2">
              <p className="small-title mb-4 text-sand/55">Independent thinking. Practical insight.</p>
              <p className="news-hero-copy max-w-xl text-sand/80">
                Explore perspectives from our team on investigations, governance, compliance and organisational risk.
              </p>
              <a href="#news-archive" className="mt-7 inline-flex min-h-11 items-center gap-4 border-b border-gold/70 pb-2 text-xs font-medium uppercase tracking-[0.12em] text-sand transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                Browse the latest
                <span aria-hidden="true" className="text-lg leading-none">↓</span>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section id="news-archive" className="section-padding scroll-mt-24 bg-sand text-navy">
        <div className="mx-auto max-w-content">
          <NewsList articles={articles} />
        </div>
      </section>
    </>
  )
}
