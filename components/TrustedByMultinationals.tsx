import Image from 'next/image'
import Link from 'next/link'
import AnimatedSection from '@/components/AnimatedSection'

const expertise = [
  { slug: 'regulatory-and-compliance', title: 'Investigation', description: 'Our senior practitioners bring together expertise in economic crime law, police investigations, and forensic accounting to examine allegations, establish the facts, and deliver evidence-led findings.' },
  { slug: 'special-situations-advisory', title: 'Governance', description: "We assess governance frameworks, internal controls, policies, and speak-up procedures against relevant legal and regulatory requirements, including the UK's Failure to Prevent Fraud offence." },
  { slug: 'forensic-investigations-and-intelligence', title: 'Advisory', description: 'We provide independent advice and strategic support to organizations facing criminal or regulatory investigations, drawing on first-hand experience within law enforcement, regulatory bodies, and complex institutional environments.' },
  { slug: 'dispute-resolution', title: 'Training', description: 'We equip organizations with the skills and knowledge to conduct effective investigations and strengthen their compliance functions through focused, practical, and interactive training programs.' },
]

export default function TrustedByMultinationals() {
  return (
    <section className="section-padding bg-[#250238] pt-8 lg:pt-10" style={{ width: '100%', minHeight: 'auto', transform: 'none', opacity: 1 }}>
      <div className="mx-auto max-w-content w-full">
        <div className="mb-12">
          <p className="small-title text-white">Services</p>
          <div className="mt-4 h-px w-full bg-[#FF9933]" />
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[450px_minmax(0,1fr)] lg:gap-20">
          <AnimatedSection>
            <h2 className="max-w-none whitespace-normal text-white lg:whitespace-nowrap" style={{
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
            {expertise.map((item, index) => (
              <AnimatedSection key={item.slug} delay={index * 0.08} className="relative">
                <Link href={`/expertise/${item.slug}`} className="group relative flex h-[360px] flex-col overflow-hidden bg-[#4A0B68] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(0,0,0,0.22)]" style={{ width: '100%' }}>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#250238]/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative h-[200px] overflow-hidden bg-[#e6e0e8]">
                    <Image src={item.slug === 'special-situations-advisory' ? '/govern1.jpeg' : item.slug === 'dispute-resolution' ? '/traning.jpeg' : item.slug === 'regulatory-and-compliance' ? '/invistage.jpeg' : '/advisory.jpeg'} alt="" fill className="object-cover opacity-90 transition duration-700 ease-out group-hover:scale-110" />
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
  )
}
