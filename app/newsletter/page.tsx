import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'
import { getPublishedNewsletters } from '@/sanity/lib/queries'
import { formatNewsDate } from '@/sanity/lib/format'

export const revalidate = 3600

export default async function NewsletterPage() {
  const newsletters = await getPublishedNewsletters()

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
            <p className="small-title mb-6 text-gold">Parametric Insights</p>
            <h1 className="max-w-[12ch] text-[clamp(3.2rem,7.2vw,7.25rem)] font-light leading-[0.94] tracking-[-0.055em] text-sand">
              Newsletter
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="border-l border-sand/20 pl-6 sm:pl-8 lg:mb-2">
              <p className="small-title mb-4 text-sand/55">Latest editions</p>
              <p className="max-w-xl text-sand/80">
                Explore our latest newsletters and download or open each edition as a PDF.
              </p>
              <a
                href="#newsletter-library"
                className="mt-7 inline-flex min-h-11 items-center gap-4 border-b border-gold/70 pb-2 text-xs font-medium uppercase tracking-[0.12em] text-sand transition-colors hover:text-gold"
              >
                Browse editions
                <span aria-hidden="true" className="text-lg leading-none">↓</span>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section id="newsletter-library" className="scroll-mt-24 bg-sand px-[var(--side-padding)] py-20 text-navy lg:py-28">
        <div className="mx-auto max-w-[1459px]">
          <AnimatedSection>
            <div className="mb-10 flex items-end justify-between border-b border-navy/20 pb-6 lg:mb-14">
              <div>
                <p className="small-title mb-3 text-navy/55">Digital library</p>
                <h2 className="text-[clamp(2.25rem,4vw,4.5rem)] font-light leading-[1.02] tracking-[-0.04em]">
                  Recent editions
                </h2>
              </div>
              {newsletters.length > 0 && (
                <p className="hidden text-sm text-navy/55 sm:block">
                  {newsletters.length} {newsletters.length === 1 ? 'edition' : 'editions'}
                </p>
              )}
            </div>
          </AnimatedSection>

          {newsletters.length === 0 ? (
            <div className="rounded-[1.25rem] border border-navy/10 bg-white px-6 py-16 text-center shadow-[0_16px_45px_rgba(36,2,55,0.06)]">
              <p className="text-xl font-medium">No newsletters have been published yet.</p>
              <p className="mt-3 text-base text-navy/65">New editions will appear here when they are published.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {newsletters.map((newsletter, index) => {
                const downloadName = newsletter.pdfFilename || `${newsletter.title}.pdf`

                return (
                  <AnimatedSection key={newsletter._id} delay={index * 0.05} className="h-full">
                    <article className="group h-full overflow-hidden rounded-[1.25rem] border border-navy/10 bg-white shadow-[0_16px_45px_rgba(36,2,55,0.07)] transition-all duration-500 hover:-translate-y-2 hover:border-navy/20 hover:shadow-[0_28px_70px_rgba(36,2,55,0.14)]">
                      <a
                        href={newsletter.pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${newsletter.title} PDF`}
                        className="block"
                      >
                        <div className="relative aspect-[3/4] overflow-hidden bg-navy/10">
                          {newsletter.coverImageUrl && (
                            <Image
                              src={newsletter.coverImageUrl}
                              alt=""
                              fill
                              sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                            />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-navy/45 via-transparent to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-15" />
                          <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-md transition-all duration-300 group-hover:bg-[#FF9933]">
                            <span aria-hidden="true" className="text-lg">↗</span>
                          </span>
                        </div>
                      </a>

                      <div className="px-5 pb-5 pt-5 sm:px-6">
                        <p className="small-title mb-3 text-navy/45">{formatNewsDate(newsletter.publishedAt)}</p>
                        <h3 className="min-h-[2.8em] text-lg font-semibold leading-[1.35] text-navy">
                          {newsletter.title}
                        </h3>
                        <div className="mt-5 flex gap-3">
                          <a
                            href={newsletter.pdfUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-11 flex-1 items-center justify-center border border-navy/15 text-xs font-medium uppercase tracking-[0.1em] text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
                          >
                            Open PDF
                          </a>
                          <a
                            href={`${newsletter.pdfUrl}?dl=${encodeURIComponent(downloadName)}`}
                            download={downloadName}
                            className="inline-flex min-h-11 flex-1 items-center justify-center bg-navy px-3 text-xs font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#3b0758]"
                          >
                            Download
                          </a>
                        </div>
                      </div>
                    </article>
                  </AnimatedSection>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
