import AnimatedSection from '@/components/AnimatedSection'
import ServiceDisciplines from '@/components/ServiceDisciplines'

export default function ServicesSection() {
  return (
    <section className="section-padding bg-[#250238] pt-16 text-white lg:pt-24">
      <div className="mx-auto max-w-content">
        <div className="border-t border-[var(--border-color)] pt-8 lg:pt-10">
          <AnimatedSection>
            <h2 className="small-title mb-12 border-b border-[var(--border-color)] pb-4 font-bold text-white lg:mb-20">Services</h2>
          </AnimatedSection>
          <AnimatedSection className="mb-14 max-w-4xl lg:mb-20">
            <p className="text-white" style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 400, fontStyle: 'normal', fontSize: '18px', lineHeight: '1.6', letterSpacing: '0.2px', margin: 0 }}>Parametric Global Consulting brings together four interconnected disciplines that help leaders establish the facts, understand wider risks, make defensible decisions and strengthen their organisations. Each discipline can be engaged independently, while drawing on the insight and expertise of the others where needed.</p>
          </AnimatedSection>
          <ServiceDisciplines />
        </div>
      </div>
    </section>
  )
}
