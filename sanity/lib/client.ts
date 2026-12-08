import { createClient } from 'next-sanity'

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'set-project-id',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2025-02-19',
  useCdn: true,
  perspective: 'published',
})

export function assertSanityConfigured() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    throw new Error(
      'Missing NEXT_PUBLIC_SANITY_PROJECT_ID. Add your Sanity project settings to .env.local.',
    )
  }
}
