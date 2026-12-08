import type { PortableTextBlock } from '@portabletext/types'
import { assertSanityConfigured, sanityClient } from './client'

export interface NewsPost {
  _id: string
  title: string
  slug: string
  excerpt: string
  author: string
  category: string
  publishedAt: string
  imageUrl?: string
  imageAlt?: string
  body?: (PortableTextBlock | SanityInlineImage)[]
  legacyHtml?: string
}

export interface SanityInlineImage {
  _key: string
  _type: 'image'
  asset: { _ref: string }
  alt?: string
}

const postFields = `{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  author,
  category,
  publishedAt,
  "imageUrl": coalesce(coverImage.asset->url, legacyImage),
  "imageAlt": coalesce(coverImage.alt, title),
  body,
  legacyHtml
}`

export async function getPublishedNews() {
  assertSanityConfigured()
  return sanityClient.fetch<NewsPost[]>(
    `*[_type == "newsPost" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc) ${postFields}`,
    {},
    { next: { revalidate: 3600, tags: ['sanity-news'] } },
  )
}

export async function getPublishedNewsBySlug(slug: string) {
  assertSanityConfigured()
  return sanityClient.fetch<NewsPost | null>(
    `*[_type == "newsPost" && slug.current == $slug && publishedAt <= now()][0] ${postFields}`,
    { slug },
    { next: { revalidate: 3600, tags: ['sanity-news'] } },
  )
}

export async function getRelatedNews(slug: string) {
  assertSanityConfigured()
  return sanityClient.fetch<NewsPost[]>(
    `*[_type == "newsPost" && slug.current != $slug && publishedAt <= now()] | order(publishedAt desc)[0...3] ${postFields}`,
    { slug },
    { next: { revalidate: 3600, tags: ['sanity-news'] } },
  )
}
