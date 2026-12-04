import Link from 'next/link'

export default function DiscussYourNeeds() {
  return (
    <section className="overflow-hidden bg-[#250238] px-[var(--side-padding)] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#300d43] px-7 py-12 sm:px-10 sm:py-14 lg:px-[72px] lg:py-16">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-32 h-[360px] w-[360px] rounded-full border border-[#FF9933]/25 transition-transform duration-700 hover:scale-110"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 right-10 h-[260px] w-[260px] rounded-full bg-[#FF9933]/10 blur-3xl"
          />

          <div className="relative grid items-end gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
            <div>
              <p className="small-title mb-5 text-[#FF9933]">Start a Conversation</p>
              <h2 className="max-w-[11em] text-[clamp(2.5rem,5vw,5.75rem)] font-light leading-[0.98] tracking-[-0.055em]">
                Let&apos;s Discuss
                <span className="block text-[#FFF7E6]">Your Need.</span>
              </h2>

              <p className="mt-7 max-w-[48rem] text-[clamp(1.05rem,1.25vw,1.25rem)] leading-[1.65] text-white/80">
                When the issues are complex, sensitive, or consequential, the right perspective matters.
              </p>

              <p className="mt-5 max-w-[48rem] text-[clamp(1rem,1.15vw,1.15rem)] leading-[1.65] text-white/65">
                Whether you are responding to an investigation, addressing a governance concern, or navigating a critical organizational decision, we bring the independent expertise and experienced judgement to help you move forward.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end">
              <p className="mb-7 max-w-[24rem] text-[clamp(1.05rem,1.2vw,1.2rem)] leading-[1.55] text-white/75 lg:text-right">
                Speak to our team about how we can support your organization.
              </p>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-5 rounded-full bg-[#FF9933] px-7 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#250238] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFF7E6] hover:shadow-[0_18px_40px_rgba(255,153,51,0.2)]"
              >
                Contact Us
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#250238] text-white transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
