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
  const visibleArticles = useMemo(
    () => activeTab === 'All' ? articles : articles.filter((article) => article.category === activeTab),
    [activeTab, articles],
  )

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-5 border-b border-navy/20 pb-4">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveTab(category)}
            className={`small-title transition-colors ${activeTab === category ? 'text-navy' : 'text-navy/50 hover:text-navy'}`}
          >
            {category}
          </button>
        ))}
      </div>

      <NewsCards articles={visibleArticles} />
    </>
  )
}
