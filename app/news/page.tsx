import AnimatedSection from '@/components/AnimatedSection'
import NewsList from '@/components/NewsList'
import { getPublishedNews } from '@/sanity/lib/queries'

export const revalidate = 3600

export default async function NewsPage() {
  const articles = await getPublishedNews()

  return (
    <>
      <section className="relative -mt-[8rem] min-h-[30vh] flex items-end pb-12 px-[var(--side-padding)] bg-navy pt-[8rem]">
        <div className="max-w-content mx-auto w-full">
          <AnimatedSection>
            <h1 className="h1-display text-sand">News &amp; Briefings</h1>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-sand pt-16 text-navy lg:pt-24">
        <div className="mx-auto max-w-content">
          <NewsList articles={articles} />
        </div>
      </section>
    </>
  )
}
