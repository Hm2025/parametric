import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import type { SanityInlineImage } from '@/sanity/lib/queries'
import { getPublishedNewsBySlug, getRelatedNews } from '@/sanity/lib/queries'
import { formatNewsDate } from '@/sanity/lib/format'
import { urlFor } from '@/sanity/lib/image'
import AnimatedSection from '@/components/AnimatedSection'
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
      <section className="article-hero relative flex items-end bg-navy">
        <div className="mx-auto w-full max-w-content">
          <AnimatedSection>
            <p className="small-title mb-4 text-gold">{article.category}</p>
            <h1 className="h1-display max-w-[12em] text-sand">{article.title}</h1>
            <div className="article-hero-meta mt-6 flex flex-wrap items-center gap-4 text-sand/80">
              <span>{formatNewsDate(article.publishedAt)}</span>
              <span>•</span>
              <span>By {article.author}</span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-white text-navy">
        <div className="mx-auto max-w-content">
          <div className="grid items-start gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <AnimatedSection className="article-feature relative aspect-[1104/627] overflow-hidden border border-navy/15 bg-navy/5">
              <Image
                src={article.imageUrl ?? '/images/news1.avif'}
                alt={article.imageAlt ?? article.title}
                fill
                sizes="(min-width: 1552px) 1104px, (min-width: 1024px) calc(100vw - 28rem), 100vw"
                className="object-cover"
                priority
              />
              <span className="article-feature-overlay" aria-hidden="true" />
            </AnimatedSection>

            <AnimatedSection delay={0.15} className="article-insight lg:sticky lg:top-8">
              <aside className="border border-navy/15 bg-sand p-6">
                <p className="small-title mb-4 text-navy/60">More insight</p>
                <div>
                  {relatedNews.map((item) => (
                    <Link key={item._id} href={`/news/${item.slug}`} className="group block border-t border-navy/15 py-4 first:border-t-0 first:pt-0 last:pb-0">
                      <p className="small-title text-navy/60">{formatNewsDate(item.publishedAt)}</p>
                      <h2 className="mt-2 text-lg leading-snug text-navy transition-colors group-hover:text-gold sm:text-xl">{item.title}</h2>
                    </Link>
                  ))}
                </div>
              </aside>
            </AnimatedSection>

            <div>
              <AnimatedSection>
                <article className="article-copy">
                  {article.body?.length ? (
                    <PortableText value={article.body} components={portableTextComponents} />
                  ) : article.legacyHtml ? (
                    <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(article.legacyHtml) }} />
                  ) : null}
                </article>

                <div className="mt-10 flex flex-col gap-6 border-t border-navy/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <Link href="/news" className="small-title inline-flex items-center gap-2 text-navy transition-colors hover:text-gold">
                    <span className="inline-block h-2 w-2 rotate-45 border-b border-l border-current" />
                    Back to news
                  </Link>

                  <div className="flex items-center gap-4">
                    <span className="small-title text-navy/60">Share:</span>
                    <button type="button" className="small-title text-navy transition-colors hover:text-gold">LinkedIn</button>
                    <button type="button" className="small-title text-navy transition-colors hover:text-gold">Email</button>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
