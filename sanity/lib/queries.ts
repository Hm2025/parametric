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

export interface Newsletter {
  _id: string
  title: string
  publishedAt: string
  coverImageUrl: string
  pdfUrl: string
  pdfFilename?: string
}

export interface ThoughtLeadership {
  _id: string
  title: string
  slug: string
  source: string
  externalUrl: string
  publishedAt: string
  coverImageUrl?: string
  coverImageAlt?: string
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

export async function getPublishedNewsletters() {
  try {
    assertSanityConfigured()
    return await sanityClient.fetch<Newsletter[]>(
      `*[_type == "newsletter" && defined(pdfFile.asset) && publishedAt <= now()] | order(publishedAt desc) {
        _id,
        title,
        publishedAt,
        "coverImageUrl": coverImage.asset->url,
        "pdfUrl": pdfFile.asset->url,
        "pdfFilename": pdfFile.asset->originalFilename
      }`,
      {},
      { next: { revalidate: 3600, tags: ['sanity-newsletters'] } },
    )
  } catch {
    return []
  }
}

export async function getPublishedThoughtLeadership() {
  try {
    assertSanityConfigured()
    return await sanityClient.fetch<ThoughtLeadership[]>(
      `*[_type == "thoughtLeadership" && defined(externalUrl) && publishedAt <= now()] | order(publishedAt desc) {
        _id,
        title,
        "slug": slug.current,
        source,
        externalUrl,
        publishedAt,
        "coverImageUrl": coverImage.asset->url,
        "coverImageAlt": coalesce(coverImage.alt, title)
      }`,
      {},
      { next: { revalidate: 3600, tags: ['sanity-thought-leadership'] } },
    )
  } catch {
    return []
  }
}
