import Image from 'next/image'
import Link from 'next/link'
import AnimatedSection from '@/components/AnimatedSection'
import { formatNewsDate } from '@/sanity/lib/format'
import type { NewsPost } from '@/sanity/lib/queries'

export default function NewsCards({
  articles,
  showImages = false,
}: {
  articles: NewsPost[]
  showImages?: boolean
}) {
  if (articles.length === 0) {
    return <p className="py-12 text-center text-navy/70">News articles will appear here soon.</p>
  }

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article, index) => (
        <AnimatedSection key={article._id} delay={index * 0.04}>
          <Link href={`/news/${article.slug}`} className="group flex h-full flex-col rounded-[1.25rem] border-[0.45rem] border-navy/15 bg-white p-3 transition-transform duration-300 hover:-translate-y-1 sm:p-4">
            {showImages && article.imageUrl && (
              <div className="relative aspect-[4/3] overflow-hidden rounded-[0.9rem] bg-navy/10">
                <Image
                  src={article.imageUrl}
                  alt={article.imageAlt ?? article.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            )}
            <div className="flex flex-1 flex-col px-1 pb-2 pt-5 sm:px-2">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="small-title text-gold">{article.category}</p>
                <p className="small-title text-navy/50">{formatNewsDate(article.publishedAt)}</p>
              </div>
              <h2 className="h2-display mb-4 text-navy transition-colors group-hover:text-gold">{article.title}</h2>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-navy/70">{article.excerpt}</p>
              <span className="small-title inline-flex items-center gap-3 text-navy transition-colors group-hover:text-gold">
                Read more
                <span className="inline-block h-2 w-2 rotate-45 border-r border-t border-current" />
              </span>
            </div>
          </Link>
        </AnimatedSection>
      ))}
    </div>
  )
}
