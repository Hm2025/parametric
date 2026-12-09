import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'
import {
  getPublishedThoughtLeadership,
  type ThoughtLeadership,
} from '@/sanity/lib/queries'
import { formatNewsDate } from '@/sanity/lib/format'

export const revalidate = 3600

interface FeaturedThought {
  _id: string
  title: string
  source: string
  externalUrl: string
  publishedAt: string
  coverImageUrl?: string
  coverImageAlt?: string
}

const featuredThoughtLeadership: FeaturedThought[] = [
  {
    _id: 'fallback-corporate-compliance-insights',
    title: 'What Charges Against Former McDonald’s CEO Can Teach Us About Investigations of Senior Officers',
    source: 'Corporate Compliance Insights',
    externalUrl: 'https://www.corporatecomplianceinsights.com/mcdonalds-ceo-sec/',
    publishedAt: '2021-01-01T00:00:00.000Z',
  },
  {
    _id: 'fallback-brave-bold-employees',
    title: 'Former UK prosecutor: Does your organizational culture produce “brave and bold” employees?',
    source: 'The FCPA Blog',
    externalUrl: 'https://www.parametricglobal.co.uk/post/former-uk-prosecutor-does-your-organizational-culture-produce-brave-and-bold-employees',
    publishedAt: '2021-01-01T00:00:00.000Z',
  },
  {
    _id: 'fallback-endless-investigations',
    title: 'Former UK prosecutor: Don’t get caught in an endless cycle of internal investigations',
    source: 'The FCPA Blog',
    externalUrl: 'https://www.parametricglobal.co.uk/post/former-uk-prosecutor-don-t-get-caught-in-an-endless-cycle-of-internal-investigations',
    publishedAt: '2021-01-01T00:00:00.000Z',
  },
  {
    _id: 'fallback-insights-issue-8',
    title: 'Parametric Insights, Issue 8: The Future of Whistleblowing: AI As The Whistleblower',
    source: 'Parametric Insights',
    externalUrl: 'https://www.parametricglobal.co.uk/_files/ugd/41c77c_e6755f054d7e4afaa3bf72c5e82a2e15.pdf',
    publishedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    _id: 'fallback-insights-issue-6',
    title: 'Parametric Insights, Issue 6: The Art Of Cooperation With Government Investigations',
    source: 'Parametric Insights',
    externalUrl: 'https://www.parametricglobal.co.uk/_files/ugd/41c77c_11e2db62baf546c4854d6e8da7f29fbe.pdf',
    publishedAt: '2023-01-01T00:00:00.000Z',
  },
  {
    _id: 'fallback-failure-to-prevent-fraud',
    title: 'Parametric Briefing: Failure to Prevent Fraud Offence',
    source: 'Parametric Briefing',
    externalUrl: 'https://www.parametricglobal.co.uk/post/failure-to-prevent-fraud-offence',
    publishedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    _id: 'fallback-corporate-criminal-liability',
    title: 'Corporate Criminal Liability Expansion & The Failure To Prevent Fraud Offence',
    source: 'Parametric Briefing',
    externalUrl: 'https://www.parametricglobal.co.uk/thought-leadership',
    publishedAt: '2023-12-01T00:00:00.000Z',
  },
]

function SourceMark({ source, title }: { source: string; title: string }) {
  const words = source.split(' ').filter(Boolean)
  const initials = words
    .slice(0, 3)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  return (
    <div
      className="flex h-full w-full flex-col justify-between bg-[radial-gradient(circle_at_top_right,_rgba(255,153,51,0.28),_transparent_35%),linear-gradient(145deg,#301044_0%,#240237_70%,#17021f_100%)] p-6 text-sand"
      aria-label={title}
    >
      <span className="small-title text-gold">{source}</span>
      <div>
        <span className="block text-[clamp(3.5rem,7vw,6rem)] font-light leading-none tracking-[-0.08em] text-white/90">
          {initials}
        </span>
        <span className="mt-3 block h-px w-16 bg-[#FF9933]" />
      </div>
    </div>
  )
}

export default async function ThoughtLeadershipPage() {
  const publishedEntries = await getPublishedThoughtLeadership()
  const items: FeaturedThought[] = publishedEntries.length > 0
    ? publishedEntries
    : featuredThoughtLeadership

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
            <h1 className="max-w-[12ch] text-[clamp(3.2rem,7.2vw,7.25rem)] font-light leading-[0.94] tracking-[-0.055em] text-sand">
              Thought Leadership
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="border-l border-sand/20 pl-6 sm:pl-8 lg:mb-2">
              <p className="small-title mb-4 text-sand/55">Featured insight</p>
              <p className="max-w-xl text-sand/80">
                Selected analysis, practical briefings, and commentary on investigations, economic crime, governance, and compliance.
              </p>
              <a
                href="#thought-library"
                className="mt-7 inline-flex min-h-11 items-center gap-4 border-b border-gold/70 pb-2 text-xs font-medium uppercase tracking-[0.12em] text-sand transition-colors hover:text-gold"
              >
                Explore the collection
                <span aria-hidden="true" className="text-lg leading-none">↓</span>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section id="thought-library" className="scroll-mt-24 bg-[#fffdf8] px-[var(--side-padding)] py-20 text-navy lg:py-28">
        <div className="mx-auto max-w-[1459px]">
          <AnimatedSection>
            <div className="mb-10 flex items-end justify-between border-b border-navy/20 pb-6 lg:mb-14">
              <div>
                <p className="small-title mb-3 text-navy/55">Selected publications</p>
                <h2 className="text-[clamp(2.25rem,4vw,4.5rem)] font-light leading-[1.02] tracking-[-0.04em]">
                  Latest thinking
                </h2>
              </div>
              <p className="hidden text-sm text-navy/55 sm:block">
                {items.length} {items.length === 1 ? 'feature' : 'features'}
              </p>
            </div>
          </AnimatedSection>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <AnimatedSection key={item._id} delay={index * 0.05} className="h-full">
                <article className="group h-full overflow-hidden rounded-[1.25rem] border border-navy/10 bg-white shadow-[0_16px_45px_rgba(36,2,55,0.07)] transition-all duration-500 hover:-translate-y-2 hover:border-navy/20 hover:shadow-[0_28px_70px_rgba(36,2,55,0.14)]">
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Read ${item.title}`}
                    className="block"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-navy/10">
                      {item.coverImageUrl ? (
                        <Image
                          src={item.coverImageUrl}
                          alt={item.coverImageAlt ?? ''}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                      ) : (
                        <SourceMark source={item.source} title={item.title} />
                      )}
                      <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-md transition-all duration-300 group-hover:bg-[#FF9933]">
                        <span aria-hidden="true" className="text-lg">↗</span>
                      </span>
                    </div>
                  </a>

                  <div className="flex min-h-[14rem] flex-col px-5 pb-6 pt-5 sm:px-6">
                    <p className="small-title mb-3 text-navy/45">{item.source}</p>
                    <h3 className="mb-5 flex-1 text-[clamp(1.15rem,1.45vw,1.45rem)] font-semibold leading-[1.25] tracking-[-0.02em] text-navy">
                      {item.title}
                    </h3>
                    <div className="flex items-center justify-between gap-4 border-t border-navy/10 pt-4">
                      {!item._id.startsWith('fallback-') && (
                        <p className="text-xs text-navy/45">{formatNewsDate(item.publishedAt)}</p>
                      )}
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="small-title inline-flex items-center gap-3 text-navy transition-colors hover:text-[#a95400]"
                      >
                        Read article
                        <span aria-hidden="true" className="inline-block h-2 w-2 rotate-45 border-r border-t border-current" />
                      </a>
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <a
              href="/newsletter"
              className="inline-flex min-h-14 items-center justify-between gap-8 border border-navy/30 px-6 text-xs font-medium uppercase tracking-[0.12em] text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
            >
              View all newsletters
              <span aria-hidden="true" className="text-lg">→</span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
