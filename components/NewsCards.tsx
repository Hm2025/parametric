import Image from 'next/image'
import Link from 'next/link'
import AnimatedSection from '@/components/AnimatedSection'
import { formatNewsDate } from '@/sanity/lib/format'
import type { NewsPost } from '@/sanity/lib/queries'

export default function NewsCards({
  articles,
  showImages = false,
  variant = 'default',
}: {
  articles: NewsPost[]
  showImages?: boolean
  variant?: 'default' | 'archive'
}) {
  if (articles.length === 0) {
    return <p className="py-12 text-center text-navy/70">News articles will appear here soon.</p>
  }

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article, index) => (
        <AnimatedSection key={article._id} delay={index * 0.04}>
          <Link
            href={`/news/${article.slug}`}
            className={variant === 'archive'
              ? 'group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(36,2,55,0.07)] ring-1 ring-navy/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(36,2,55,0.13)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy'
              : 'group flex h-full flex-col rounded-[1.25rem] border-[0.45rem] border-navy/15 bg-white p-3 transition-transform duration-300 hover:-translate-y-1 sm:p-4'}
          >
            {showImages && article.imageUrl && (
              <div className={`relative overflow-hidden bg-navy/10 ${variant === 'archive' ? 'aspect-[16/10]' : 'aspect-[4/3] rounded-[0.9rem]'}`}>
                <Image
                  src={article.imageUrl}
                  alt={article.imageAlt ?? article.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            )}
            <div className={`flex flex-1 flex-col ${variant === 'archive' ? 'px-5 pb-6 pt-5 sm:px-6 sm:pb-7' : 'px-1 pb-2 pt-5 sm:px-2'}`}>
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className={`small-title text-gold ${variant === 'archive' ? 'rounded-full bg-[#fff3df] px-3 py-1' : ''}`}>{article.category}</p>
                <p className="small-title text-navy/50">{formatNewsDate(article.publishedAt)}</p>
              </div>
              <h2 className={`h2-display mb-4 font-semibold text-navy transition-colors group-hover:text-gold ${variant === 'archive' ? 'news-card-title' : ''}`}>{article.title}</h2>
              <p className={`mb-6 flex-1 text-sm leading-relaxed text-navy/70 ${variant === 'archive' ? 'news-card-excerpt' : ''}`}>{article.excerpt}</p>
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
