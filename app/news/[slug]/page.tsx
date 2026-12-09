import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import type { SanityInlineImage } from '@/sanity/lib/queries'
import { getPublishedNewsBySlug, getRelatedNews } from '@/sanity/lib/queries'
import { formatNewsDate } from '@/sanity/lib/format'
import { urlFor } from '@/sanity/lib/image'
import AnimatedSection from '@/components/AnimatedSection'
import ArticleShare from '@/components/ArticleShare'
import sanitizeHtml from 'sanitize-html'

export const revalidate = 3600

function isSanityInlineImage(value: unknown): value is SanityInlineImage {
  if (!value || typeof value !== 'object' || !('asset' in value)) return false
  const asset = value.asset
  return (
    typeof asset === 'object' &&
    asset !== null &&
    '_ref' in asset &&
    typeof asset._ref === 'string'
  )
}

const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!isSanityInlineImage(value)) return null

      return (
        <figure className="my-8">
          <Image
            src={urlFor(value).width(1200).url()}
            alt={value.alt ?? ''}
            width={1200}
            height={800}
            className="h-auto w-full"
          />
        </figure>
      )
    },
  },
  marks: {
    link: ({ children, value }) => (
      <a
        href={value?.href}
        className="text-gold underline"
        rel="noreferrer"
        target="_blank"
      >
        {children}
      </a>
    ),
  },
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [article, relatedNews] = await Promise.all([
    getPublishedNewsBySlug(slug),
    getRelatedNews(slug),
  ])
  if (!article) return notFound()

  return (
    <>
      <section className="news-article-hero relative -mt-[8rem] isolate overflow-hidden bg-navy px-[var(--side-padding)] pb-12 pt-[10rem] text-sand sm:pb-16 lg:pb-20 lg:pt-[13rem]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-32 h-[34rem] w-[34rem] rounded-full border border-sand/10 sm:-right-20 sm:-top-44 sm:h-[44rem] sm:w-[44rem]">
          <div className="absolute inset-12 rounded-full border border-sand/10" />
          <div className="absolute inset-28 rounded-full border border-sand/10" />
          <div className="absolute inset-44 rounded-full border border-sand/10" />
        </div>

        <div className="relative mx-auto grid w-full max-w-content items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <AnimatedSection>
            <Link href="/news" className="mb-9 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.12em] text-sand/70 transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
              <span aria-hidden="true" className="text-lg leading-none">←</span>
              News &amp; Briefings
            </Link>
            <p className="small-title mb-5 text-gold">{article.category}</p>
            <h1 className="max-w-[13ch] text-[clamp(2.8rem,5.6vw,6rem)] font-light leading-[0.98] tracking-[-0.05em] text-sand">
              {article.title}
            </h1>
            <p className="article-hero-excerpt mt-6 max-w-[42rem] text-sand/75">{article.excerpt}</p>
            <div className="article-hero-meta mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sand/70">
              <span>{formatNewsDate(article.publishedAt)}</span>
              <span aria-hidden="true" className="text-gold">•</span>
              <span>By {article.author}</span>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sand/10 shadow-[0_24px_70px_rgba(0,0,0,0.25)]">
              <Image
                src={article.imageUrl ?? '/images/news1.avif'}
                alt={article.imageAlt ?? article.title}
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                priority
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-[#fffdf8] text-navy">
        <div className="mx-auto grid max-w-content items-start gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-20">
          <div className="min-w-0">
            <AnimatedSection>
              <article id="article-body" className="news-article-copy">
                {article.body?.length ? (
                  <PortableText value={article.body} components={portableTextComponents} />
                ) : article.legacyHtml ? (
                  <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(article.legacyHtml) }} />
                ) : null}
              </article>
              <ArticleShare title={article.title} />
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.15} className="news-article-aside">
            <aside className="border-t border-navy/20 pt-6 lg:sticky lg:top-8">
              <p className="small-title mb-5 text-gold">More to explore</p>
              <div className="space-y-3">
                {relatedNews.map((item, index) => (
                  <Link
                    key={item._id}
                    href={`/news/${item.slug}`}
                    className="group flex gap-4 border border-navy/10 bg-white p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-navy/25 hover:shadow-[0_12px_30px_rgba(36,2,55,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                  >
                    {item.imageUrl ? (
                      <span className="relative block h-20 w-20 shrink-0 overflow-hidden bg-navy/10">
                        <Image
                          src={item.imageUrl}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </span>
                    ) : (
                      <span aria-hidden="true" className="flex h-20 w-20 shrink-0 items-center justify-center bg-navy text-sm text-gold">
                        0{index + 1}
                      </span>
                    )}
                    <span className="min-w-0 py-1">
                      <span className="small-title block text-navy/50">{formatNewsDate(item.publishedAt)}</span>
                      <span className="mt-2 block text-sm font-medium leading-snug text-navy transition-colors group-hover:text-[#a95400]">{item.title}</span>
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-7 bg-navy p-6 text-sand">
                <p className="small-title text-gold">Need support?</p>
                <p className="article-aside-copy mt-3 text-sand/80">Speak with our team about a sensitive or complex issue.</p>
                <Link href="/contact" className="mt-5 inline-flex items-center gap-3 border-b border-gold/70 pb-2 text-xs font-medium uppercase tracking-[0.1em] text-sand transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                  Contact us
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </aside>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
