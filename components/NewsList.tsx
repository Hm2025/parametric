'use client'

import { useMemo, useState } from 'react'
import NewsCards from '@/components/NewsCards'
import type { NewsPost } from '@/sanity/lib/queries'

export default function NewsList({ articles }: { articles: NewsPost[] }) {
  const categories = useMemo(
    () => ['All', ...new Set(articles.map((article) => article.category))],
    [articles],
  )
  const [activeTab, setActiveTab] = useState('All')
  const [search, setSearch] = useState('')
  const visibleArticles = useMemo(
    () => articles.filter((article) => {
      const matchesCategory = activeTab === 'All' || article.category === activeTab
      const searchText = `${article.title} ${article.excerpt} ${article.category}`.toLowerCase()
      return matchesCategory && searchText.includes(search.trim().toLowerCase())
    }),
    [activeTab, articles, search],
  )

  return (
    <>
      <div className="mb-8 flex flex-col gap-5 border-b border-navy/15 pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="small-title mb-3 text-gold">The newsroom</p>
          <h2 className="text-3xl font-light tracking-[-0.04em] sm:text-4xl">Explore our latest thinking</h2>
        </div>
        <p className="news-result-count text-navy/55" aria-live="polite">
          {visibleArticles.length} {visibleArticles.length === 1 ? 'insight' : 'insights'}
        </p>
      </div>

      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveTab(category)}
              aria-pressed={activeTab === category}
              className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.08em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                activeTab === category
                  ? 'border-navy bg-navy text-sand'
                  : 'border-navy/20 text-navy/65 hover:border-navy/50 hover:text-navy'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <label className="relative block w-full lg:max-w-sm">
          <span className="sr-only">Search news and briefings</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search insights"
            className="news-search-input w-full border-b border-navy/25 bg-transparent py-3 pl-1 pr-10 text-sm text-navy placeholder:text-navy/45 focus:border-navy focus:outline-none"
          />
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="pointer-events-none absolute right-1 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/65">
            <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.5" />
            <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </label>
      </div>

      {visibleArticles.length > 0 ? (
        <NewsCards articles={visibleArticles} showImages variant="archive" />
      ) : (
        <div className="border border-navy/15 bg-white px-6 py-12 text-center sm:px-10">
          <p className="text-lg text-navy/75">No articles match your search.</p>
          <button
            type="button"
            onClick={() => {
              setActiveTab('All')
              setSearch('')
            }}
            className="mt-5 border-b border-navy/40 pb-1 text-xs font-medium uppercase tracking-[0.1em] text-navy transition-colors hover:border-gold hover:text-[#a95400] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  )
}
