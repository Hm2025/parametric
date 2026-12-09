import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'
import { services } from '@/lib/data'

const investigationFocusAreas = [
  {
    title: 'Strategic Counsel',
    text: 'Providing seasoned expertise and practical support to clients facing complex, event-driven legal, regulatory, financial, or reputational threats. Our Advisors leverage unrivalled real-world experience of navigating atypical situations, offering strategic insights and actionable solutions to help clients protect value and exploit opportunity.',
  },
  {
    title: 'Independent Inquiries and Investigations',
    text: 'Leading independent inquiries, reviews, or high-stakes investigations with integrity. Our Advisors have led Independent Inquiries and reviews, as well as high-profile corporate investigations on behalf of clients facing heightened scrutiny or seeking to uncover facts and learn lessons.',
  },
  {
    title: 'Coaching and Mentoring',
    text: 'Offering personalised coaching and mentoring to C-suite leaders, executives, and management who are navigating change, complexity, or uncertainty. Our Advisers have decades of experience at the top, where they have harnessed invaluable insights on resilient leadership, conflict resolution and change management.',
  },
  {
    title: 'Crisis Response Support',
    text: 'Delivering hands-on crisis management support from experts who have successfully led organisations through a broad spectrum of crises and material threat events. Our Advisors include some of the most well-known corporate “trouble-shooters” in the United Kingdom, who have steered domestic and international businesses through existential crises.',
  },
]

const trainingAreas = [
  {
    title: 'Investigative Skills and Techniques',
    text: 'Equipping professionals with the knowledge and practical skills to plan and conduct investigations, gather and assess evidence, interview relevant individuals and document findings.',
  },
  {
    title: 'Fraud, Corruption and Economic Crime',
    text: 'Building awareness and understanding of financial misconduct, bribery, corruption, money laundering and how to identify and respond to potential concerns.',
  },
  {
    title: 'Compliance and Risk Management',
    text: 'Strengthening the capabilities of compliance teams and employees to identify regulatory risks, understand obligations and support effective control frameworks.',
  },
  {
    title: 'Governance and Accountability',
    text: 'Helping boards, executives and management teams understand their governance responsibilities, oversight obligations and roles in promoting accountability.',
  },
  {
    title: 'Whistleblowing and Internal Reporting',
    text: 'Equipping relevant personnel to manage disclosures appropriately, assess concerns and support effective reporting and escalation procedures.',
  },
]

const trainingApproach = [
  { step: '01', title: 'Understand', text: 'Build knowledge of relevant risks, responsibilities and requirements.' },
  { step: '02', title: 'Develop', text: 'Strengthen the technical skills and professional judgement needed to respond effectively.' },
  { step: '03', title: 'Apply', text: 'Practise through relevant scenarios, case studies and interactive exercises.' },
  { step: '04', title: 'Strengthen', text: 'Embed learning into everyday processes, decisions and organisational practices.' },
]

const governanceAreas = [
  {
    title: 'Compliance Programme Design and Development',
    text: "Developing and strengthening compliance programmes that reflect an organisation's operating environment, risk exposure and regulatory obligations.",
  },
  {
    title: 'Policies and Procedures',
    text: 'Creating, reviewing and updating internal policies and procedures to support accountability, consistency and effective organisational controls.',
  },
  {
    title: 'Governance Structures and Board Advisory',
    text: 'Advising on governance arrangements, oversight responsibilities and structures that support effective decision-making and accountability.',
  },
  {
    title: 'Regulatory Risk Assessment',
    text: 'Assessing regulatory exposure, identifying governance gaps and evaluating the effectiveness of existing compliance and control frameworks.',
  },
  {
    title: 'Remediation Planning',
    text: 'Helping organisations address weaknesses identified through investigations, regulatory findings or internal reviews.',
  },
]

const governanceApproach = [
  { step: '01', title: 'Assess', text: 'Understand existing frameworks, controls and governance gaps.' },
  { step: '02', title: 'Strengthen', text: 'Develop or improve policies, procedures and compliance programs.' },
  { step: '03', title: 'Implement', text: 'Support training, organizational adoption and effective oversight.' },
  { step: '04', title: 'Monitor', text: 'Establish mechanisms to assess progress and sustain improvements.' },
]

const investigationAreas = [
  {
    title: 'Fraud and Financial Misconduct',
    text: 'Examining allegations involving financial irregularities, misappropriation, procurement concerns, accounting issues and other forms of economic crime.',
  },
  {
    title: 'Corruption and Bribery',
    text: 'Investigating suspected corruption, improper payments, conflicts of interest and conduct that may expose an organisation to regulatory or reputational risk.',
  },
  {
    title: 'Whistleblowing and Protected Disclosures',
    text: 'Providing a credible, independent process for assessing disclosures and sensitive allegations raised by employees or other stakeholders.',
  },
  {
    title: 'Workplace and Professional Misconduct',
    text: 'Establishing facts in sensitive workplace matters, including conduct concerns involving senior personnel, management or regulated professionals.',
  },
  {
    title: 'Third-Party and Supply Chain Concerns',
    text: 'Investigating issues arising through suppliers, partners, intermediaries and other relationships that create organisational exposure.',
  },
]

const investigationApproach = [
  { step: '01', title: 'Assess', text: 'Understand the allegations, circumstances, and scope of the investigation.' },
  { step: '02', title: 'Investigate', text: 'Examine evidence, review records, and engage relevant stakeholders.' },
  { step: '03', title: 'Establish Findings', text: 'Analyze the evidence and document objective, defensible findings.' },
  { step: '04', title: 'Inform Action', text: 'Provide insights to support appropriate organizational, disciplinary, or regulatory responses.' },
]

const advisoryAreas = [
  {
    title: 'Regulatory and Institutional Engagement',
    text: 'Advising on interactions with regulators, oversight bodies and institutions, particularly in sensitive or high-scrutiny situations.',
  },
  {
    title: 'Crisis and Incident Response',
    text: 'Supporting leadership teams in assessing complex situations, determining appropriate responses and managing organisational implications.',
  },
  {
    title: 'Stakeholder Management',
    text: 'Advising on the interests, expectations and concerns of key stakeholders and how they should inform organisational decisions.',
  },
  {
    title: 'Reputational Risk and Response',
    text: 'Helping organisations understand reputational exposure and develop considered responses that protect stakeholder confidence.',
  },
  {
    title: 'Governance and Leadership Advisory',
    text: 'Supporting boards and senior executives through sensitive decisions involving accountability, oversight and institutional credibility.',
  },
]

const advisoryApproach = [
  { step: '01', title: 'Understand', text: 'Establish the circumstances, context, and implications of the challenge.' },
  { step: '02', title: 'Evaluate', text: 'Assess options, risks, stakeholder interests, and potential consequences.' },
  { step: '03', title: 'Advise', text: "Develop a considered course of action aligned with the organization's circumstances and interests." },
  { step: '04', title: 'Navigate', text: 'Support decision-makers through implementation, engagement, and evolving developments.' },
]

const servicePageContent = {
  'dispute-resolution': {
    title: 'Training',
    image: '/traning.jpeg',
    paragraphs: [
      'Building the capabilities to manage risk and strengthen accountability.',
      'Effective governance and compliance depend not only on the frameworks organisations establish, but also on the knowledge and capabilities of the people responsible for putting them into practice.',
      'Parametric Global Consulting designs and delivers practical training programmes that equip organisations and their people with the skills, knowledge and judgement needed to manage complex risks, conduct effective investigations and strengthen compliance and governance functions.',
      'Drawing on experience across law, investigations, forensic accounting, compliance and regulatory environments, we translate specialist knowledge into relevant, practical learning that reflects the challenges organisations face.',
      'Parametric GC designs and delivers tailored training programmes to help organisations strengthen the knowledge and practical capabilities of their teams across investigative, compliance and governance functions.',
    ],
  },
  'regulatory-and-compliance': {
    title: 'Governance',
    image: '/images/people.avif',
    paragraphs: [
      'Governance is the accumulated effect of decisions an organization makes consistently, under scrutiny, over time. ParametricGC advises businesses and institutions on the structures, policies, and programs that allow those decisions to withstand examination whenever they are tested. Our governance work includes compliance program design and development, policy creation and periodic review, governance structure advisory and board-level support, regulatory risk assessment, and remediation planning in the wake of an investigation, a regulatory finding, or an internal review that has identified material gaps.',
      'We work alongside leadership teams, boards, and compliance functions to ensure that governance reflects how the organization genuinely operates, because a framework that does not account for the realities of the business it is meant to govern will not hold when it is needed most.',
      'In practice: Following a regulatory review that identified significant weaknesses in an international development agency\'s anti-fraud and corruption controls, ParametricGC was engaged to redesign the organisation\'s compliance framework. The engagement included a full policy review, the design of a new whistleblowing procedure, training delivered across four country offices, and a monitoring framework that allowed the organisation to demonstrate sustained improvement to its oversight body.',
    ],
  },
  'forensic-investigations-and-intelligence': {
    title: 'Advisory',
    image: '/advisory.jpeg',
    paragraphs: [
      'The most consequential decisions an organization faces often sit beyond the boundaries of a single investigation or a single policy review, touching reputation, stakeholder confidence, regulatory relationships, and the long-term strategic direction of the business itself. Our strategic advisory practice supports leadership teams and boards through precisely those decisions, drawing on regulatory understanding, investigative insight, and commercial judgment to help our clients determine not only what has happened, but what should happen next and how to communicate that course of action to the audiences who need to hear it.',
      'In practice: A membership body facing public allegations of governance failure engaged ParametricGC to advise its board through the period between the allegations surfacing and the completion of the independent review. Our strategic counsel covered stakeholder communication, regulatory engagement, interim governance measures, and the sequencing of public disclosures, ensuring the organisation maintained credibility throughout a period of sustained scrutiny.',
    ],
  },
} as const

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export default async function ExpertisePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) return notFound()

  if (slug === 'special-situations-advisory') {
    return (
      <div className="service-detail-copy">
        <section className="article-hero relative -mt-[6rem] flex min-h-[620px] items-end overflow-hidden bg-navy pt-[6rem] lg:-mt-[8rem] lg:min-h-[680px] lg:pt-[8rem]">
          <Image src="/govern1.jpeg" alt="Governance and organisational accountability" fill priority sizes="100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#180721]/95 via-[#180721]/65 to-[#180721]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#180721]/75 via-transparent to-transparent" />
          <div className="relative z-10 mx-auto w-full max-w-content pb-16 lg:pb-20">
            <AnimatedSection>
              <p className="small-title mb-5 text-[#FF9933]">Parametric GC capabilities</p>
              <h1 className="max-w-[12ch] text-sand" style={{ fontSize: 'clamp(3.5rem,7vw,7.5rem)', lineHeight: '0.92', letterSpacing: '-0.055em' }}>Governance</h1>
              <p className="mt-7 max-w-[43rem] text-sand/90" style={{ fontSize: 'clamp(1.25rem,2vw,1.75rem)', lineHeight: '1.35' }}>
                Stronger governance. Greater organizational accountability.
              </p>
            </AnimatedSection>
          </div>
        </section>

        <section className="bg-white px-[var(--side-padding)] py-20 text-navy lg:py-28">
          <div className="mx-auto max-w-[1459px]">
            <AnimatedSection>
              <div className="grid items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
                <h2 className="max-w-[12ch] text-[clamp(1.35rem,2vw,2rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-navy">
                  Stronger governance.<br />
                  Greater organizational accountability.
                </h2>
                <div className="max-w-[48rem] space-y-6">
                  <p className="text-[clamp(1.35rem,2vw,2rem)] leading-[1.35] tracking-[-0.02em]">
                    Governance is shaped by the decisions an organization makes consistently, particularly when those decisions are subject to scrutiny. Effective governance requires more than policies and procedures; it demands structures, controls, and practices that reflect how an organization operates and provide a sound basis for accountability.
                  </p>
                  <p>
                    Parametric Global Consulting advises businesses and institutions on the governance frameworks, policies, and compliance programs needed to manage risk, meet regulatory expectations, and strengthen organizational oversight. We combine legal, investigative, and compliance expertise with an understanding of organizational dynamics to help clients develop practical frameworks that are fit for purpose and capable of withstanding scrutiny.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <section className="bg-[#250238] px-[var(--side-padding)] py-20 text-white lg:py-28">
          <div className="mx-auto max-w-[1459px]">
            <AnimatedSection>
              <div className="mb-12 flex items-end justify-between border-b border-white/20 pb-6">
                <div>
                  <p className="small-title mb-3 text-[#FF9933]">Areas of expertise</p>
                  <h2 className="max-w-[16ch] text-[clamp(2.25rem,4vw,4.5rem)] leading-[1.02] tracking-[-0.04em]">Our governance work</h2>
                </div>
              </div>
            </AnimatedSection>

            <div className="grid gap-px overflow-hidden border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-5">
              {governanceAreas.map((area, index) => (
                <AnimatedSection key={area.title} delay={index * 0.07} className="h-full">
                  <article className="group flex h-full min-h-[300px] flex-col justify-between bg-[#250238] p-6 transition-all duration-500 hover:-translate-y-2 hover:bg-[#3c1451] lg:min-h-[350px]">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FF9933]/70 text-sm text-[#FF9933] transition-colors duration-300 group-hover:bg-[#FF9933] group-hover:text-[#250238]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="mb-4 text-[clamp(1.25rem,1.5vw,1.75rem)] leading-[1.12] tracking-[-0.03em]">{area.title}</h3>
                      <p className="text-white/75" style={{ fontSize: '16px', lineHeight: '1.55' }}>{area.text}</p>
                    </div>
                  </article>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-[#fff7e6] px-[var(--side-padding)] py-20 text-navy lg:py-28">
          <div className="mx-auto max-w-[1459px]">
            <AnimatedSection>
              <div className="mb-14 grid items-end gap-6 lg:grid-cols-[1fr_0.75fr]">
                <div>
                  <p className="small-title mb-4 text-navy/60">Our Approach</p>
                  <h2 className="max-w-[14ch] text-[clamp(2.25rem,4vw,4.5rem)] leading-[1.02] tracking-[-0.04em]">From assessment to stronger governance</h2>
                </div>
                <p className="max-w-[38rem] lg:justify-self-end">
                  We work alongside leadership teams, boards and compliance functions to ensure governance frameworks are grounded in the realities of the organizations they are designed to serve.
                </p>
              </div>
            </AnimatedSection>

            <div className="grid border-y border-navy/20 sm:grid-cols-2 lg:grid-cols-4">
              {governanceApproach.map((item, index) => (
                <AnimatedSection key={item.step} delay={index * 0.08} className="h-full">
                  <article className="group h-full border-b border-navy/15 px-0 py-8 transition-all duration-300 hover:px-5 sm:border-r sm:border-navy/15 sm:px-6 lg:border-b-0 lg:first:pl-0">
                    <p className="mb-12 text-sm font-medium tracking-[0.18em] text-navy/45">{item.step}</p>
                    <h3 className="mb-4 text-[clamp(1.5rem,2vw,2.25rem)] leading-none tracking-[-0.03em]">{item.title}</h3>
                    <p style={{ fontSize: '16px', lineHeight: '1.55' }}>{item.text}</p>
                  </article>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-[var(--side-padding)] py-20 text-navy lg:py-28">
          <div className="mx-auto grid max-w-[1459px] items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <AnimatedSection>
              <div className="relative min-h-[420px] overflow-hidden lg:min-h-[560px]">
                <Image src="/govern1.jpeg" alt="Governance framework in practice" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-[1.03]" />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.12} className="flex">
              <div className="flex flex-col justify-between bg-[#250238] p-8 text-white sm:p-12 lg:p-16">
                <div>
                  <p className="small-title mb-6 text-[#FF9933]">In practice</p>
                  <h2 className="max-w-[16ch] text-[clamp(2.25rem,3.5vw,4rem)] leading-[1.05] tracking-[-0.04em]">Strengthening anti-fraud and corruption governance</h2>
                  <div className="mt-8 space-y-5 max-w-[43rem] text-white/80">
                    <p>Following a regulatory review that identified significant weaknesses in an international development agency&apos;s anti-fraud and corruption controls, ParametricGC was engaged to redesign its compliance framework.</p>
                    <p>The engagement involved a comprehensive policy review, development of a new whistleblowing procedure, training across four country offices and establishment of a monitoring framework for sustained improvement.</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <section className="bg-[#250238] px-[var(--side-padding)] py-20 text-white lg:py-24">
          <AnimatedSection>
            <div className="mx-auto flex max-w-[1459px] flex-col items-start justify-between gap-10 border-t border-white/20 pt-10 lg:flex-row lg:items-end">
              <div>
                <p className="small-title mb-5 text-[#FF9933]">Strengthen your governance framework</p>
                <h2 className="max-w-[18ch] text-[clamp(2.25rem,4vw,4.5rem)] leading-[1.02] tracking-[-0.04em]">Governance is only as strong as the systems, controls and behaviours that uphold it.</h2>
              </div>
              <Link href="/contact" className="button-primary shrink-0 border-[#FF9933] text-[#FF9933]">
                Speak to our team
                <span className="inline-block h-2 w-2 rotate-45 border-r border-t border-current" />
              </Link>
            </div>
          </AnimatedSection>
        </section>
      </div>
    )
  }

  if (slug === 'regulatory-and-compliance') {
    return (
      <div className="service-detail-copy">
        <section className="article-hero relative -mt-[6rem] flex min-h-[620px] items-end overflow-hidden bg-navy pt-[6rem] lg:-mt-[8rem] lg:min-h-[680px] lg:pt-[8rem]">
          <Image src="/invistage.jpeg" alt="Independent investigations" fill priority sizes="100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#180721]/95 via-[#180721]/65 to-[#180721]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#180721]/75 via-transparent to-transparent" />
          <div className="relative z-10 mx-auto w-full max-w-content pb-16 lg:pb-20">
            <AnimatedSection>
              <p className="small-title mb-5 text-[#FF9933]">Parametric GC capabilities</p>
              <h1 className="max-w-[12ch] text-sand" style={{ fontSize: 'clamp(3.5rem,7vw,7.5rem)', lineHeight: '0.92', letterSpacing: '-0.055em' }}>Investigation</h1>
              <p className="mt-7 max-w-[46rem] text-sand/90" style={{ fontSize: 'clamp(1.25rem,2vw,1.75rem)', lineHeight: '1.35' }}>
                Independent advice for complex organisational decisions.
              </p>
            </AnimatedSection>
          </div>
        </section>

        <section className="bg-white px-[var(--side-padding)] py-20 text-navy lg:py-28">
          <div className="mx-auto max-w-[1459px]">
            <AnimatedSection>
              <div className="grid items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
                <h2 className="max-w-[12ch] text-[clamp(1.35rem,2vw,2rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-navy">
                  Independent investigations.<br />
                  Defensible findings
                </h2>
                <div className="max-w-[48rem] space-y-6">
                  <p className="text-[clamp(1.35rem,2vw,2rem)] leading-[1.35] tracking-[-0.02em]">
                    When allegations of fraud, corruption, money laundering or other forms of economic crime emerge, the credibility of an organisation&apos;s response is as important as the outcome itself. Establishing the facts requires more than examining evidence; it demands independence, sound judgement and a thorough understanding of the circumstances surrounding each allegation.
                  </p>
                  <p>
                    Parametric Global Consulting conducts independent investigations into sensitive and complex organisational matters. Bringing together expertise in economic crime law, law enforcement, forensic accounting and compliance, our practitioners establish the facts through rigorous, evidence-led processes and deliver findings that can withstand internal, regulatory and legal scrutiny.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <section className="bg-[#250238] px-[var(--side-padding)] py-20 text-white lg:py-28">
          <div className="mx-auto max-w-[1459px]">
            <AnimatedSection>
              <div className="mb-12 flex items-end justify-between border-b border-white/20 pb-6">
                <div>
                  <p className="small-title mb-3 text-[#FF9933]">Areas of investigation expertise</p>
                  <h2 className="max-w-[16ch] text-[clamp(2.25rem,4vw,4.5rem)] leading-[1.02] tracking-[-0.04em]">Independent investigations for sensitive matters</h2>
                </div>
              </div>
            </AnimatedSection>

            <div className="grid gap-px overflow-hidden border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-5">
              {investigationAreas.map((area, index) => (
                <AnimatedSection key={area.title} delay={index * 0.07} className="h-full">
                  <article className="group flex h-full min-h-[300px] flex-col justify-between bg-[#250238] p-6 transition-all duration-500 hover:-translate-y-2 hover:bg-[#3c1451] lg:min-h-[350px]">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FF9933]/70 text-sm text-[#FF9933] transition-colors duration-300 group-hover:bg-[#FF9933] group-hover:text-[#250238]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="mb-4 text-[clamp(1.25rem,1.5vw,1.75rem)] leading-[1.12] tracking-[-0.03em]">{area.title}</h3>
                      <p className="text-white/75" style={{ fontSize: '16px', lineHeight: '1.55' }}>{area.text}</p>
                    </div>
                  </article>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-[#fff7e6] px-[var(--side-padding)] py-20 text-navy lg:py-28">
          <div className="mx-auto max-w-[1459px]">
            <AnimatedSection>
              <div className="mb-14 grid items-end gap-6 lg:grid-cols-[1fr_0.75fr]">
                <div>
                  <p className="small-title mb-4 text-navy/60">Our Approach</p>
                  <h2 className="max-w-[14ch] text-[clamp(2.25rem,4vw,4.5rem)] leading-[1.02] tracking-[-0.04em]">From allegation to defensible findings</h2>
                </div>
                <p className="max-w-[38rem] lg:justify-self-end">
                  We recognize that sensitive investigations rarely exist in isolation. Understanding the organizational context, stakeholder relationships, and wider implications is often just as important as establishing what happened.
                </p>
              </div>
            </AnimatedSection>

            <div className="grid border-y border-navy/20 sm:grid-cols-2 lg:grid-cols-4">
              {investigationApproach.map((item, index) => (
                <AnimatedSection key={item.step} delay={index * 0.08} className="h-full">
                  <article className="group h-full border-b border-navy/15 px-0 py-8 transition-all duration-300 hover:px-5 sm:border-r sm:border-navy/15 sm:px-6 lg:border-b-0 lg:first:pl-0">
                    <p className="mb-12 text-sm font-medium tracking-[0.18em] text-navy/45">{item.step}</p>
                    <h3 className="mb-4 text-[clamp(1.5rem,2vw,2.25rem)] leading-none tracking-[-0.03em]">{item.title}</h3>
                    <p style={{ fontSize: '16px', lineHeight: '1.55' }}>{item.text}</p>
                  </article>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-[var(--side-padding)] py-20 text-navy lg:py-28">
          <div className="mx-auto grid max-w-[1459px] items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <AnimatedSection>
              <div className="relative min-h-[420px] overflow-hidden lg:min-h-[560px]">
                <Image src="/invistage.jpeg" alt="Independent investigation in practice" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-[1.03]" />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.12} className="flex">
              <div className="flex flex-col justify-between bg-[#250238] p-8 text-white sm:p-12 lg:p-16">
                <div>
                  <p className="small-title mb-6 text-[#FF9933]">In practice</p>
                  <h2 className="max-w-[16ch] text-[clamp(2.25rem,3.5vw,4rem)] leading-[1.05] tracking-[-0.04em]">Independent findings for consequential decisions</h2>
                  <div className="mt-8 space-y-5 max-w-[43rem] text-white/80">
                    <p>A multinational organisation identified irregularities across procurement activity in two operating regions and engaged ParametricGC to establish the facts.</p>
                    <p>The resulting investigation combined documentary and transactional review, interviews across multiple jurisdictions and carefully documented findings to support internal action and potential regulatory disclosure.</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <section className="bg-[#250238] px-[var(--side-padding)] py-20 text-white lg:py-24">
          <AnimatedSection>
            <div className="mx-auto flex max-w-[1459px] flex-col items-start justify-between gap-10 border-t border-white/20 pt-10 lg:flex-row lg:items-end">
              <div>
                <p className="small-title mb-5 text-[#FF9933]">Bringing Clarity to Complex Decisions</p>
                <h2 className="max-w-[18ch] text-[clamp(2.25rem,4vw,4.5rem)] leading-[1.02] tracking-[-0.04em]">When the stakes are high, the credibility of the process matters as much as the conclusions it produces.</h2>
              </div>
              <Link href="/contact" className="button-primary shrink-0 border-[#FF9933] text-[#FF9933]">
                Speak to our team
                <span className="inline-block h-2 w-2 rotate-45 border-r border-t border-current" />
              </Link>
            </div>
          </AnimatedSection>
        </section>
      </div>
    )
  }

  if (slug === 'forensic-investigations-and-intelligence') {
    return (
      <div className="service-detail-copy">
        <section className="article-hero relative -mt-[6rem] flex min-h-[620px] items-end overflow-hidden bg-navy pt-[6rem] lg:-mt-[8rem] lg:min-h-[680px] lg:pt-[8rem]">
          <Image src="/advisory.jpeg" alt="Independent strategic advisory" fill priority sizes="100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#180721]/95 via-[#180721]/65 to-[#180721]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#180721]/75 via-transparent to-transparent" />
          <div className="relative z-10 mx-auto w-full max-w-content pb-16 lg:pb-20">
            <AnimatedSection>
              <p className="small-title mb-5 text-[#FF9933]">Parametric GC capabilities</p>
              <h1 className="max-w-[12ch] text-sand" style={{ fontSize: 'clamp(3.5rem,7vw,7.5rem)', lineHeight: '0.92', letterSpacing: '-0.055em' }}>Advisory</h1>
              <p className="mt-7 max-w-[46rem] text-sand/90" style={{ fontSize: 'clamp(1.25rem,2vw,1.75rem)', lineHeight: '1.35' }}>
                Independent advice for complex organisational decisions.
              </p>
            </AnimatedSection>
          </div>
        </section>

        <section className="bg-white px-[var(--side-padding)] py-20 text-navy lg:py-28">
          <div className="mx-auto max-w-[1459px]">
            <AnimatedSection>
              <div className="grid items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
                <h2 className="max-w-[12ch] text-[clamp(1.35rem,2vw,2rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-navy">
                  Independent advice for complex organizational decisions.
                </h2>
                <div className="max-w-[48rem] space-y-6">
                  <p className="text-[clamp(1.35rem,2vw,2rem)] leading-[1.35] tracking-[-0.02em]">
                    The most consequential decisions organizations face often extend beyond a single investigation or policy review. They involve wider considerations around reputation, stakeholder confidence, regulatory relationships, and the long-term interests of the organization.
                  </p>
                  <p>
                    Parametric Global Consulting provides independent strategic advice to leadership teams and boards navigating complex situations. Drawing on investigative insight, regulatory understanding, and commercial judgment, we help decision-makers understand the implications of their circumstances, evaluate their options, and determine an appropriate course of action.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <section className="bg-[#250238] px-[var(--side-padding)] py-20 text-white lg:py-28">
          <div className="mx-auto max-w-[1459px]">
            <AnimatedSection>
              <div className="mb-12 flex items-end justify-between border-b border-white/20 pb-6">
                <div>
                  <p className="small-title mb-3 text-[#FF9933]">Areas of expertise</p>
                  <h2 className="max-w-[16ch] text-[clamp(2.25rem,4vw,4.5rem)] leading-[1.02] tracking-[-0.04em]">Strategic advisory across complex challenges</h2>
                </div>
              </div>
            </AnimatedSection>

            <div className="grid gap-px overflow-hidden border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-5">
              {advisoryAreas.map((area, index) => (
                <AnimatedSection key={area.title} delay={index * 0.07} className="h-full">
                  <article className="group flex h-full min-h-[300px] flex-col justify-between bg-[#250238] p-6 transition-all duration-500 hover:-translate-y-2 hover:bg-[#3c1451] lg:min-h-[350px]">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FF9933]/70 text-sm text-[#FF9933] transition-colors duration-300 group-hover:bg-[#FF9933] group-hover:text-[#250238]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="mb-4 text-[clamp(1.25rem,1.5vw,1.75rem)] leading-[1.12] tracking-[-0.03em]">{area.title}</h3>
                      <p className="text-white/75" style={{ fontSize: '16px', lineHeight: '1.55' }}>{area.text}</p>
                    </div>
                  </article>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-[#fff7e6] px-[var(--side-padding)] py-20 text-navy lg:py-28">
          <div className="mx-auto max-w-[1459px]">
            <AnimatedSection>
              <div className="mb-14 grid items-end gap-6 lg:grid-cols-[1fr_0.75fr]">
                <div>
                  <p className="small-title mb-4 text-navy/60">Our Approach</p>
                  <h2 className="max-w-[14ch] text-[clamp(2.25rem,4vw,4.5rem)] leading-[1.02] tracking-[-0.04em]">From complexity to informed action</h2>
                </div>
                <p className="max-w-[38rem] lg:justify-self-end">
                  We recognize that complex organizational challenges rarely have straightforward answers. The right course of action requires an understanding of the facts, the regulatory and commercial environment, the interests of relevant stakeholders, and the potential consequences of each decision.
                </p>
              </div>
            </AnimatedSection>

            <div className="grid border-y border-navy/20 sm:grid-cols-2 lg:grid-cols-4">
              {advisoryApproach.map((item, index) => (
                <AnimatedSection key={item.step} delay={index * 0.08} className="h-full">
                  <article className="group h-full border-b border-navy/15 px-0 py-8 transition-all duration-300 hover:px-5 sm:border-r sm:border-navy/15 sm:px-6 lg:border-b-0 lg:first:pl-0">
                    <p className="mb-12 text-sm font-medium tracking-[0.18em] text-navy/45">{item.step}</p>
                    <h3 className="mb-4 text-[clamp(1.5rem,2vw,2.25rem)] leading-none tracking-[-0.03em]">{item.title}</h3>
                    <p style={{ fontSize: '16px', lineHeight: '1.55' }}>{item.text}</p>
                  </article>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-[var(--side-padding)] py-20 text-navy lg:py-28">
          <div className="mx-auto grid max-w-[1459px] items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <AnimatedSection>
              <div className="relative min-h-[420px] overflow-hidden lg:min-h-[560px]">
                <Image src="/advisory.jpeg" alt="Strategic advisory in practice" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-[1.03]" />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.12} className="flex">
              <div className="flex flex-col justify-between bg-[#250238] p-8 text-white sm:p-12 lg:p-16">
                <div>
                  <p className="small-title mb-6 text-[#FF9933]">In practice</p>
                  <h2 className="max-w-[16ch] text-[clamp(2.25rem,3.5vw,4rem)] leading-[1.05] tracking-[-0.04em]">Strategic advice for a membership body facing governance allegations</h2>
                  <div className="mt-8 space-y-5 max-w-[43rem] text-white/80">
                    <p>A membership body facing public allegations of governance failure engaged PGC to advise its board during the period between the allegations emerging and completion of an independent review.</p>
                    <p>Our strategic counsel covered stakeholder communication, regulatory engagement, interim governance measures and the sequencing of public disclosures, helping the organisation navigate sustained scrutiny with a credible, considered approach.</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <section className="bg-[#250238] px-[var(--side-padding)] py-20 text-white lg:py-24">
          <AnimatedSection>
            <div className="mx-auto flex max-w-[1459px] flex-col items-start justify-between gap-10 border-t border-white/20 pt-10 lg:flex-row lg:items-end">
              <div>
                <p className="small-title mb-5 text-[#FF9933]">Navigate Complex Organizational Decisions</p>
                <h2 className="max-w-[18ch] text-[clamp(2.25rem,4vw,4.5rem)] leading-[1.02] tracking-[-0.04em]">When sensitive issues emerge, deciding what happens next can be as consequential as understanding what has happened.</h2>
              </div>
              <Link href="/contact" className="button-primary shrink-0 border-[#FF9933] text-[#FF9933]">
                Speak to our team
                <span className="inline-block h-2 w-2 rotate-45 border-r border-t border-current" />
              </Link>
            </div>
          </AnimatedSection>
        </section>
      </div>
    )
  }

  if (slug === 'dispute-resolution') {
    return (
      <div className="service-detail-copy">
        <section className="article-hero relative -mt-[6rem] flex min-h-[620px] items-end overflow-hidden bg-navy pt-[6rem] lg:-mt-[8rem] lg:min-h-[680px] lg:pt-[8rem]">
          <Image
            src="/traning.jpeg"
            alt="Parametric training"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#180721]/95 via-[#180721]/65 to-[#180721]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#180721]/70 via-transparent to-transparent" />
          <div className="relative z-10 mx-auto w-full max-w-content pb-16 lg:pb-20">
            <AnimatedSection>
              <p className="small-title mb-5 text-[#FF9933]">Parametric GC capabilities</p>
              <h1 className="max-w-[13ch] text-sand" style={{ fontSize: 'clamp(3.5rem,7vw,7.5rem)', lineHeight: '0.92', letterSpacing: '-0.055em' }}>Training</h1>
              <p className="mt-7 max-w-[45rem] text-sand/90" style={{ fontSize: 'clamp(1.25rem,2vw,1.75rem)', lineHeight: '1.35' }}>
                Building the capabilities to manage risk and strengthen accountability.
              </p>
            </AnimatedSection>
          </div>
        </section>

        <section className="bg-white px-[var(--side-padding)] py-20 text-navy lg:py-28">
          <div className="mx-auto max-w-[1459px]">
            <AnimatedSection>
              <div className="grid items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
                <h2 className="max-w-[12ch] text-[clamp(1.35rem,2vw,2rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-navy">
                  Building the capabilities to manage risk and strengthen accountability.
                </h2>
                <div className="max-w-[48rem] space-y-6">
                  <p className="text-[clamp(1.35rem,2vw,2rem)] leading-[1.35] tracking-[-0.02em]">
                    Effective governance and compliance depend not only on the frameworks organizations establish but also on the knowledge and capabilities of the people responsible for putting them into practice.
                  </p>
                  <p>
                    Parametric Global Consulting designs and delivers practical training programmes that equip organizations and their people with the skills, knowledge, and judgement needed to manage complex risks, conduct effective investigations and strengthen compliance and governance functions.
                  </p>
                  <p>
                    Drawing on experience across law, investigations, forensic accounting, compliance and regulatory environments, we translate specialist knowledge into relevant, practical learning that reflects the challenges organisations face.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <section className="bg-[#250238] px-[var(--side-padding)] py-20 text-white lg:py-28">
          <div className="mx-auto max-w-[1459px]">
            <AnimatedSection>
              <div className="mb-12 flex items-end justify-between border-b border-white/20 pb-6">
                <div>
                  <p className="small-title mb-3 text-[#FF9933]">Areas of expertise</p>
                  <h2 className="max-w-[16ch] text-[clamp(2.25rem,4vw,4.5rem)] leading-[1.02] tracking-[-0.04em]">Training expertise built around real-world risk</h2>
                </div>
              </div>
            </AnimatedSection>

            <div className="grid gap-px overflow-hidden border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-5">
              {trainingAreas.map((area, index) => (
                <AnimatedSection key={area.title} delay={index * 0.07} className="h-full">
                  <article className="group flex h-full min-h-[300px] flex-col justify-between bg-[#250238] p-6 transition-all duration-500 hover:-translate-y-2 hover:bg-[#3c1451] lg:min-h-[350px]">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FF9933]/70 text-sm text-[#FF9933] transition-colors duration-300 group-hover:bg-[#FF9933] group-hover:text-[#250238]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="mb-4 text-[clamp(1.25rem,1.5vw,1.75rem)] leading-[1.12] tracking-[-0.03em]">{area.title}</h3>
                      <p className="text-white/75" style={{ fontSize: '16px', lineHeight: '1.55' }}>{area.text}</p>
                    </div>
                  </article>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-[#fff7e6] px-[var(--side-padding)] py-20 text-navy lg:py-28">
          <div className="mx-auto max-w-[1459px]">
            <AnimatedSection>
              <div className="mb-14 grid items-end gap-6 lg:grid-cols-[1fr_0.75fr]">
                <div>
                  <p className="small-title mb-4 text-navy/60">Our Approach</p>
                  <h2 className="max-w-[14ch] text-[clamp(2.25rem,4vw,4.5rem)] leading-[1.02] tracking-[-0.04em]">From knowledge to capability</h2>
                </div>
                <div className="max-w-[38rem] space-y-5 lg:justify-self-end">
                  <p>
                    We believe effective training should go beyond transferring knowledge. It should help participants understand how to apply what they learn within the realities of their roles and organisations.
                  </p>
                  <p>
                    Our programmes are designed around the specific needs, operating environments and risk exposures of each client. We combine specialist instruction with practical scenarios, interactive discussions and relevant case examples to encourage active participation and real-world application.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            <div className="grid border-y border-navy/20 sm:grid-cols-2 lg:grid-cols-4">
              {trainingApproach.map((item, index) => (
                <AnimatedSection key={item.step} delay={index * 0.08} className="h-full">
                  <article className="group h-full border-b border-navy/15 px-0 py-8 transition-all duration-300 hover:px-5 sm:border-r sm:border-navy/15 sm:px-6 lg:border-b-0 lg:first:pl-0">
                    <p className="mb-12 text-sm font-medium tracking-[0.18em] text-navy/45">{item.step}</p>
                    <h3 className="mb-4 text-[clamp(1.5rem,2vw,2.25rem)] leading-none tracking-[-0.03em]">{item.title}</h3>
                    <p style={{ fontSize: '16px', lineHeight: '1.55' }}>{item.text}</p>
                  </article>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-[var(--side-padding)] py-20 text-navy lg:py-28">
          <div className="mx-auto grid max-w-[1459px] items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <AnimatedSection>
              <div className="relative min-h-[420px] overflow-hidden lg:min-h-[560px]">
                <Image src="/traning.jpeg" alt="Training programme in practice" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-[1.03]" />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.12} className="flex">
              <div className="flex flex-col justify-between bg-[#250238] p-8 text-white sm:p-12 lg:p-16">
                <div>
                  <p className="small-title mb-6 text-[#FF9933]">In practice</p>
                  <h2 className="max-w-[15ch] text-[clamp(2.25rem,3.5vw,4rem)] leading-[1.05] tracking-[-0.04em]">Building investigative and compliance capabilities across organisations</h2>
                  <div className="mt-8 space-y-5 max-w-[43rem] text-white/80">
                    <p>Parametric GC designs and delivers tailored training programmes to help organisations strengthen the knowledge and practical capabilities of their teams across investigative, compliance and governance functions.</p>
                    <p>Each programme is adapted to the professional audience and operating environment, combining relevant subject matter with practical exercises and scenarios that reflect the challenges participants encounter in their work.</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <section className="bg-[#250238] px-[var(--side-padding)] py-20 text-white lg:py-24">
          <AnimatedSection>
            <div className="mx-auto flex max-w-[1459px] flex-col items-start justify-between gap-10 border-t border-white/20 pt-10 lg:flex-row lg:items-end">
              <div>
                <p className="small-title mb-5 text-[#FF9933]">Strengthen your organisation&apos;s capabilities</p>
                <h2 className="max-w-[18ch] text-[clamp(2.25rem,4vw,4.5rem)] leading-[1.02] tracking-[-0.04em]">Develop the skills to manage risk and promote accountability.</h2>
              </div>
              <Link href="/contact" className="button-primary shrink-0 border-[#FF9933] text-[#FF9933]">
                Speak to our team
                <span className="inline-block h-2 w-2 rotate-45 border-r border-t border-current" />
              </Link>
            </div>
          </AnimatedSection>
        </section>
      </div>
    )
  }

  const pageContent = servicePageContent[slug as keyof typeof servicePageContent]

  return (
    <>
      <section className="article-hero relative flex items-end bg-navy">
        <div className="max-w-content mx-auto w-full">
          <AnimatedSection>
            <p className="small-title mb-4 text-white/70">{pageContent?.title || service.title}</p>
            <h1 className="h1-display text-sand">{pageContent?.title || service.title}</h1>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-white pt-16 text-navy lg:pt-24">
        <div className="mx-auto max-w-content">
          <div className="space-y-8 lg:space-y-12">
            <AnimatedSection>
              <div className="mb-8 border-b border-navy/20 pb-4">
                <p className="small-title text-navy/70">Overview</p>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <div className="article-feature relative aspect-[1104/627] overflow-hidden border border-navy/15 bg-navy/5">
                <Image src={pageContent?.image || service.image || '/images/bg1.avif'} alt={pageContent?.title || service.title} fill sizes="(min-width: 1552px) 1104px, 100vw" className="object-cover" />
                <span className="article-feature-overlay" aria-hidden="true" />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <article className="article-copy">
                <div>
                  {[pageContent?.paragraphs[0] || service.shortDesc, ...(pageContent?.paragraphs.slice(1) || [
                    `Our ${service.title.toLowerCase()} practice advises on the full spectrum of matters, from routine advisory work to the most complex, high-value transactions and disputes. We take a commercial, results-oriented approach that prioritises your strategic objectives.`,
                  ])].map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy pt-24 text-white lg:pt-32">
        <div className="max-w-content mx-auto">
          <AnimatedSection>
            <div className="mb-12 border-b border-white/20 pb-4">
              <p className="small-title text-white/70">Our Focus Areas</p>
            </div>
          </AnimatedSection>
          <div className="grid gap-8 lg:grid-cols-2">
            {investigationFocusAreas.map((area, index) => (
              <AnimatedSection key={area.title} delay={index * 0.08}>
                <div className="border-t border-white/20 pt-6">
                  <h3 className="mb-3 text-2xl font-light leading-tight text-white">{area.title}</h3>
                  <p className="max-w-[42rem] text-base leading-relaxed text-white/80">{area.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

        </div>
      </section>

      <section className="section-padding bg-white text-navy">
        <div className="mx-auto max-w-content">
          <AnimatedSection>
            <div className="border-t border-navy/20 pt-8">
              <Link href="/contact" className="button-primary border-navy bg-navy text-white hover:border-navy">
                Get in touch
                <span className="inline-block h-2 w-2 rotate-45 border-r border-t border-current" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
