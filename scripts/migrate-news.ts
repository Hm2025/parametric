import { loadEnvConfig } from '@next/env'
import { createClient } from 'next-sanity'
import { allArticles } from '../lib/data'

loadEnvConfig(process.cwd())

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const token = process.env.SANITY_API_TOKEN

if (!projectId || !token) {
  throw new Error(
    'Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_TOKEN before migrating the existing news posts.',
  )
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2025-02-19',
  useCdn: false,
  token,
})

function parseLegacyDate(date: string) {
  const [day, month, year] = date.split('.').map(Number)
  const parsed = new Date(Date.UTC(year, month - 1, day))
  if (
    !Number.isInteger(day) ||
    !Number.isInteger(month) ||
    !Number.isInteger(year) ||
    parsed.getUTCDate() !== day ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCFullYear() !== year
  ) {
    throw new Error(`Invalid legacy news date "${date}".`)
  }
  return parsed.toISOString()
}

async function migrateNews() {
  for (const article of allArticles) {
    await client.createIfNotExists({
      _id: `news-${article.slug}`,
      _type: 'newsPost',
      title: article.title,
      slug: { _type: 'slug', current: article.slug },
      excerpt: article.excerpt,
      author: article.author,
      category: article.category,
      publishedAt: parseLegacyDate(article.date),
      legacyHtml: article.content,
      legacyImage: article.image,
    })
  }

  console.log(`Imported ${allArticles.length} existing news posts.`)
}

void migrateNews().catch((error: unknown) => {
  console.error('Failed to migrate legacy news posts:', error)
  process.exitCode = 1
})
