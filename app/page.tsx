import Link from 'next/link'
import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'
import TestimonialsCarousel from '@/components/TestimonialsCarousel'
import { allArticles } from '@/lib/data'

const expertise = [
  { slug: 'regulatory-and-compliance', title: <>Investigation</>, description: 'Our senior practitioners bring together expertise in economic crime law, police investigations, and forensic accounting to examine allegations, establish the facts, and deliver evidence-led findings.' },
  { slug: 'special-situations-advisory', title: <>Governance</>, description: "We assess governance frameworks, internal controls, policies, and speak-up procedures against relevant legal and regulatory requirements, including the UK's Failure to Prevent Fraud offence." },
  { slug: 'forensic-investigations-and-intelligence', title: <>Advisory</>, description: 'We provide independent advice and strategic support to organizations facing criminal or regulatory investigations, drawing on first-hand experience within law enforcement, regulatory bodies, and complex institutional environments.' },
  { slug: 'dispute-resolution', title: <>Training</>, description: 'We equip organizations with the skills and knowledge to conduct effective investigations and strengthen their compliance functions through focused, practical, and interactive training programs.' },
  { slug: 'reputation-management-and-crisis-response', title: <>Reputation Management<br />and Crisis Response</>, description: 'Multidisciplinary teams dealing with actions and events that threaten businesses, brands, and personal reputations.' },
  { slug: 'fintech-and-digital-assets-advisory', title: <>Fintech and Digital<br />Assets Advisory</>, description: 'Advice on regulation, investigations, digital assets, and complex cryptocurrency disputes.' },
  { slug: 'civil-fraud', title: <>Civil<br />Fraud</>, description: 'Expertise in civil fraud-related investigations, litigation, asset tracing, and recovery.' },
  { slug: 'private-client-advisory', title: <>Private Client<br />Advisory</>, description: 'Specific expertise for high net worth individuals and owner-managed businesses in the UK and internationally.' },
]

const featuredArticles = [
  { article: allArticles[0], image: allArticles[0].image, excerpt: allArticles[0].excerpt },
  { article: allArticles[1], image: allArticles[1].image, excerpt: allArticles[1].excerpt },
  { article: allArticles[1], image: allArticles[2].image, excerpt: allArticles[0].excerpt },
  { article: allArticles[2], image: allArticles[3].image, excerpt: allArticles[2].excerpt },
]

function Arrow() {
  return <span className="inline-block h-2 w-2 rotate-45 border-r border-t border-current" />
}

export default function Home() {
  return (
    <>
      <section className="relative -mt-[6rem] min-h-screen overflow-hidden bg-navy px-[var(--side-padding)] pt-[6rem] lg:-mt-[8rem] lg:min-h-screen lg:pt-[8rem]">
        <video autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover object-center opacity-90 scale-[1.08] motion-safe:animate-[slow-pan_20s_ease-in-out_infinite_alternate]">
          <source src="/herosection.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,153,51,0.18),_transparent_32%),linear-gradient(90deg,rgba(37,2,56,0.72),rgba(37,2,56,0.52),rgba(37,2,56,0.78))]" />
        <div className="cloud cloud-two" />
        <div className="cloud cloud-three" />
        <div className="hero-orb left-[-10%] top-[12%] h-72 w-72 bg-[#ff9b4d]/20 blur-3xl" />
        <div className="hero-orb right-[-8%] bottom-[7%] h-80 w-80 bg-[#ffd5a2]/15 blur-3xl" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] max-w-content items-center justify-center lg:min-h-[calc(100vh-8rem)]">
          <AnimatedSection className="w-full">
            <h1 className="mx-auto text-center text-sand transition-transform duration-700 hover:scale-[1.01]" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 400, fontStyle: 'normal', fontSize: '80px', lineHeight: '112%', letterSpacing: '-0.01em', textAlign: 'center' }}>
              <span className="block">Independent investigations and advisory expertise for complex, consequential decisions.</span>
            </h1>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-white px-[var(--side-padding)] pb-20 pt-12 text-[#250238] sm:pb-20 sm:pt-16 2xl:min-h-[799px] 2xl:pb-[86px] 2xl:pt-0">
        <div className="mx-auto max-w-[1459px] 2xl:pt-[86px]">
          <div className="mb-8 sm:mb-10 2xl:mb-[31px]">
            <h2 className="mb-5 pl-0 text-[clamp(1.1rem,1.6vw,1.875rem)] font-semibold uppercase leading-[1.117] tracking-[-0.05em] 2xl:mb-[30px] 2xl:pl-[18px] 2xl:text-[30px]">
              About Us
            </h2>
            <div className="h-px w-full bg-[#ff6501]" />
          </div>

          <div className="grid min-w-0 items-start gap-8 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-10 2xl:grid-cols-[363px_480px_478px] 2xl:justify-between 2xl:gap-0 2xl:pl-[18px] 2xl:pt-[47px]">
            <AnimatedSection className="min-w-0 lg:col-span-2 2xl:col-span-1">
              <h3 className="m-0 max-w-[363px] text-[clamp(2rem,2.08vw,2.5rem)] font-normal leading-[1.35] tracking-[0.02em] text-[#250238] 2xl:text-[40px]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                <span className="block">Independent judgement.</span>
                <span className="block">Multidisciplinary expertise.</span>
              </h3>
            </AnimatedSection>

            <AnimatedSection delay={0.15} className="min-w-0">
              <div className="grid gap-8 2xl:gap-[68px]">
                <p className="m-0 text-left text-[clamp(1rem,1.05vw,1.25rem)] leading-[1.45] tracking-[0.02em] 2xl:text-[20px]">
                  In an era of heightened regulatory scrutiny, complex cross-border exposure and growing demands for corporate accountability, organisational decisions carry significant consequences. Parametric GC works alongside general counsel, boards and senior compliance leaders to navigate these complex and sensitive situations. We provide independent investigations, strategic advice and specialist advisory support across financial fraud, corporate misconduct, governance and organisational risk.
                </p>
                <p className="m-0 text-left text-[clamp(1rem,1.05vw,1.25rem)] leading-[1.45] tracking-[0.02em] 2xl:hidden">
                  Our approach brings together expertise across law, investigations, forensic accounting, compliance, and strategic advisory. This multidisciplinary perspective allows us to look beyond the immediate issue, understand the wider organizational context, and provide objective findings and practical advice that support sound, defensible decisions.
                </p>
                <p className="m-0 hidden text-left text-[20px] leading-[1.45] tracking-[0.02em] 2xl:block">
                  Our approach brings together expertise across law, investigations, forensic accounting, compliance, and strategic advisory. This multidisciplinary perspective allows us to look beyond the immediate issue, understand the wider organizational context, and provide objective findings and practical advice that support sound, defensible decisions.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2} className="min-w-0">
              <div className="grid gap-8 2xl:gap-[68px]">
                <p className="m-0 text-left text-[clamp(1rem,1.05vw,1.25rem)] leading-[1.45] tracking-[0.02em] 2xl:hidden">
                  We combine this depth of expertise with an agile, responsive approach to delivery. Our deliberately senior-led model ensures experienced professionals remain closely involved throughout each engagement, adapting to the needs and complexities of the assignment while maintaining the highest standards of professional integrity, discretion and evidentiary rigour.
                </p>
                <p className="m-0 text-left text-[clamp(1rem,1.05vw,1.25rem)] leading-[1.45] tracking-[0.02em] 2xl:hidden">
                  Whether establishing the facts, advising on a complex issue, or supporting organizational improvement, our focus is on helping clients address challenges effectively and strengthen their organizational resilience.
                </p>
                <p className="m-0 hidden text-left text-[20px] leading-[1.45] tracking-[0.02em] 2xl:block">
                  We combine this depth of expertise with an agile, responsive approach to delivery. Our deliberately senior-led model ensures experienced professionals remain closely involved throughout each engagement, adapting to the needs and complexities of the assignment while maintaining the highest standards of professional integrity, discretion and evidentiary rigour.
                </p>
                <p className="m-0 hidden text-left text-[20px] leading-[1.45] tracking-[0.02em] 2xl:block">
                  Whether establishing the facts, advising on a complex issue, or supporting organizational improvement, our focus is on helping clients address challenges effectively and strengthen their organizational resilience.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#250238] pt-8 lg:pt-10" style={{ width: '100%', minHeight: 'auto', transform: 'none', opacity: 1 }}>
        <div className="mx-auto max-w-content w-full">
          <div className="mb-12">
            <p className="small-title text-white">Services</p>
            <div className="mt-4 h-px w-full bg-[#FF9933]" />
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[450px_minmax(0,1fr)] lg:gap-14">
            <AnimatedSection>
              <h2 className="max-w-none whitespace-nowrap text-white" style={{
                fontFamily: 'var(--font-effra), sans-serif',
                fontWeight: 300,
                fontStyle: 'normal',
                fontSize: 'clamp(2.25rem, 2.5vw, 3.4rem)',
                lineHeight: '1.35',
                letterSpacing: '-0.05em',
                margin: 0,
              }}>
                <span className="block">Trusted by Multinationals</span>
                <span className="block">and International Institutions</span>
              </h2>
            </AnimatedSection>

            <div className="grid w-full gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
              {expertise.slice(0, 4).map((item, index) => (
                <AnimatedSection key={item.slug} delay={index * 0.08} className="relative">
                  <Link href={`/expertise/${item.slug}`} className="group relative flex h-[360px] flex-col overflow-hidden bg-[#4A0B68] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(0,0,0,0.22)]" style={{ width: '100%' }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#250238]/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative h-[200px] overflow-hidden bg-[#e6e0e8]">
                      <Image src={item.slug === 'special-situations-advisory' ? '/images/invist.png' : item.slug === 'dispute-resolution' ? '/images/intell.png' : item.slug === 'regulatory-and-compliance' ? '/images/gov.png' : item.slug === 'forensic-investigations-and-intelligence' ? '/images/advisory.png' : '/images/bg1.avif'} alt="" fill className="object-cover opacity-90 transition duration-700 ease-out group-hover:scale-110" />
                    </div>

                    <div className="relative flex flex-1 flex-col justify-start bg-[#3F075E] px-5 pb-6 pt-8 text-white transition-all duration-300 group-hover:bg-[#4A0B68] sm:px-6 sm:pb-7 sm:pt-9">
                      <div>
                        <h3 className="mb-3 text-[clamp(1.4rem,1.5vw,2.1rem)] leading-[1.1] tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-0.5" style={{ fontFamily: 'var(--font-effra), sans-serif', fontWeight: 300 }}>
                          {item.title}
                        </h3>
                        <p className="line-clamp-5 max-w-full text-sm leading-relaxed text-white/80 transition-opacity duration-300 group-hover:text-white">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TestimonialsCarousel />

      <section aria-label="Our approach" className="relative isolate min-h-[520px] overflow-hidden bg-[#c4b4a8] text-[#250238] lg:min-h-[620px]">
        <AnimatedSection className="absolute inset-0">
          <Image src="/shortelt.jpeg" alt="" fill priority sizes="100vw" className="object-cover object-[72%_center] sm:object-[68%_center] lg:object-right" />
        </AnimatedSection>
        <div className="relative z-10 mx-auto flex min-h-[520px] max-w-[1920px] items-start px-[clamp(2rem,11vw,13rem)] pb-12 pt-[clamp(4.5rem,10vh,5.5rem)] lg:min-h-[620px] lg:pb-16 lg:pt-[72px]">
          <AnimatedSection delay={1.8} className="w-full">
            <blockquote className="approach-copy m-0 max-w-[760px] text-left text-[clamp(1.75rem,1.9vw,2.25rem)] font-medium leading-[1.35] tracking-[0.02em] text-[#240237] transition-[transform,text-shadow] duration-500 lg:max-w-[700px] lg:text-[36px]">
              Every engagement is different! We adapt to the context and complexity of each assignment, but our objective remains consistent: independent judgement, evidentiary rigour, and findings that support sound, defensible decisions.
            </blockquote>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-[#fff7e6] px-[var(--side-padding)] py-[clamp(3.25rem,5vw,5.75rem)]">
        <div className="mx-auto max-w-[1526px]">
          <AnimatedSection className="mb-8 sm:mb-10">
            <h2 className="mb-5 px-4 text-[clamp(1.45rem,1.7vw,2rem)] font-semibold uppercase leading-tight tracking-[0.02em] text-[#250238]">
              News &amp; Briefings
            </h2>
            <div className="h-px w-full bg-[#ff6a1a]" />
          </AnimatedSection>

          <div className="rounded-2xl bg-[#fff0d3] p-4 sm:p-6 lg:p-[30px_34px]">
            <div className="grid auto-cols-[84%] grid-flow-col gap-4 overflow-x-auto snap-x snap-mandatory pb-2 sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-4 lg:gap-6">
              {featuredArticles.map(({ article, image, excerpt }, index) => (
                <AnimatedSection key={`${article.slug}-${index}`} delay={index * 0.08} className="h-full snap-start">
                  <Link href={`/news/${article.slug}`} className="group relative block aspect-[0.7] h-full min-h-[390px] overflow-hidden rounded-[18px] bg-[#4b1764] text-white sm:min-h-0">
                    <Image src={image} alt="" fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 84vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-[#4b1764]/70 transition-colors duration-300 group-hover:bg-[#4b1764]/60" />
                    <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-7 lg:p-8">
                      <h3 className="max-w-[17ch] text-[clamp(1.35rem,1.55vw,1.9rem)] leading-[1.12] text-white" style={{ fontFamily: 'var(--font-effra), sans-serif', fontWeight: 300 }}>
                        {article.title}
                      </h3>
                      <p className="line-clamp-3 max-w-[32ch] text-[clamp(0.95rem,1vw,1.15rem)] leading-[1.22] text-white/95" style={{ fontFamily: 'var(--font-effra), sans-serif', fontWeight: 300 }}>
                        {excerpt}
                      </p>
                    </div>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
