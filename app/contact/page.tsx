import AnimatedSection from '@/components/AnimatedSection'
import ContactForm from '@/components/ContactForm'

const areasOfWork = [
  'Independent investigations',
  'Governance and advisory',
  'Compliance and organisational risk',
]

export default function ContactPage() {
  return (
    <div className="contact-page">
      <section className="relative overflow-hidden bg-navy px-[var(--side-padding)] pb-16 pt-28 text-sand sm:pb-20 lg:pb-28 lg:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full border border-sand/10 sm:-right-20 sm:-top-48 sm:h-[40rem] sm:w-[40rem]">
          <div className="absolute inset-10 rounded-full border border-sand/10" />
          <div className="absolute inset-24 rounded-full border border-sand/10" />
          <div className="absolute inset-40 rounded-full border border-sand/10" />
        </div>

        <div className="relative mx-auto grid w-full max-w-content items-end gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <AnimatedSection>
            <p className="small-title mb-6 text-gold">Contact Parametric</p>
            <h1 className="max-w-[13ch] text-[clamp(3.2rem,7.2vw,7.25rem)] font-light leading-[0.94] tracking-[-0.055em] text-sand">
              Let&apos;s start a conversation.
            </h1>
            <p className="contact-description mt-7 max-w-[42rem] text-sand/80">
              Tell us a little about the issue you are navigating. Our team will be in touch to understand how we can help.
            </p>
            <a href="#contact-form" className="mt-9 inline-flex min-h-12 items-center gap-4 border-b border-gold/70 pb-2 text-sm font-medium uppercase tracking-[0.12em] text-sand transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
              Share an enquiry
              <span aria-hidden="true" className="text-xl leading-none">↘</span>
            </a>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <aside className="border-l border-sand/20 pl-6 sm:pl-8 lg:mb-2">
              <p className="small-title mb-6 text-sand/55">How we can help</p>
              <ul className="space-y-4">
                {areasOfWork.map((area, index) => (
                  <li key={area} className="flex items-start gap-4 text-sand">
                    <span className="mt-1 text-xs tracking-[0.12em] text-gold">0{index + 1}</span>
                    <span className="contact-area-copy">{area}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-sand text-navy">
        <div className="mx-auto grid max-w-content gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
          <AnimatedSection>
            <div id="contact-form" className="scroll-mt-28 rounded-sm bg-white p-6 shadow-[0_24px_70px_rgba(36,2,55,0.08)] sm:p-10 lg:p-12">
              <p className="small-title mb-4 text-navy/55">Get in touch</p>
              <h2 className="text-3xl font-light tracking-[-0.04em] sm:text-4xl">How can we support you?</h2>
              <p className="contact-form-intro mt-4 max-w-xl text-navy/65">
                Share what you can, and we&apos;ll make sure your enquiry reaches the right people.
              </p>
              <ContactForm />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="flex h-full flex-col gap-8">
              <section className="border-t border-navy/20 pt-6">
                <p className="small-title mb-5 text-navy/55">London office</p>
                <h2 className="text-2xl font-light tracking-[-0.03em]">Parametric Global Consulting</h2>
                <address className="contact-detail-copy mt-3 not-italic text-navy/70">
                  20-22 Wenlock Road<br />
                  London, England, N1 7GU
                </address>
              </section>

              <div className="grid gap-6 border-y border-navy/20 py-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <p className="small-title mb-2 text-navy/55">Email</p>
                  <a className="contact-detail-copy text-navy transition-colors hover:text-[#a95400] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy" href="mailto:info@parametricglobal.co.uk">
                    info@parametricglobal.co.uk
                  </a>
                </div>
                <div>
                  <p className="small-title mb-2 text-navy/55">Telephone</p>
                  <a className="contact-detail-copy text-navy transition-colors hover:text-[#a95400] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy" href="tel:+442080583120">
                    +44 (0)208 058 3120
                  </a>
                </div>
              </div>

              <div className="group relative min-h-[15rem] flex-1 overflow-hidden bg-navy/10">
                <iframe
                  title="Map showing 20-22 Wenlock Road, London, N1 7GU"
                  src="https://www.google.com/maps?q=20-22%20Wenlock%20Road%2C%20London%2C%20N1%207GU&output=embed"
                  className="absolute inset-0 h-full w-full border-0 grayscale transition duration-500 group-hover:grayscale-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=20-22%20Wenlock%20Road%2C%20London%2C%20N1%207GU"
                  target="_blank"
                  rel="noreferrer"
                  className="absolute bottom-4 left-4 inline-flex min-h-11 items-center gap-3 bg-white px-4 text-xs font-medium uppercase tracking-[0.1em] text-navy shadow-sm transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  Open in Maps
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
