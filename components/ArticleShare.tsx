'use client'

import Link from 'next/link'

export default function ArticleShare({ title }: { title: string }) {
  function shareOnLinkedIn() {
    const shareUrl = new URL('https://www.linkedin.com/sharing/share-offsite/')
    shareUrl.searchParams.set('url', window.location.href)
    window.open(shareUrl.toString(), '_blank', 'noopener,noreferrer')
  }

  function shareByEmail() {
    const subject = encodeURIComponent(title)
    const body = encodeURIComponent(`${title}\n\n${window.location.href}`)
    window.location.href = `mailto:?subject=${subject}&body=${body}`
  }

  return (
    <div className="mt-12 flex flex-col gap-5 border-t border-navy/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
      <Link href="/news/" className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.1em] text-navy transition-colors hover:text-[#a95400] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
        <span aria-hidden="true" className="text-lg leading-none">←</span>
        Back to news
      </Link>
      <div className="flex flex-wrap items-center gap-3">
        <span className="small-title mr-1 text-navy/55">Share this article</span>
        <button type="button" onClick={shareOnLinkedIn} className="article-share-button">
          LinkedIn
        </button>
        <button type="button" onClick={shareByEmail} className="article-share-button">
          Email
        </button>
      </div>
    </div>
  )
}
