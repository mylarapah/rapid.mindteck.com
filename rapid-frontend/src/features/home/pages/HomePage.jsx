import { lazy } from 'react'
import { FEATURES_DATA } from '../../../shared/constants'
import ScrollReveal from '../../../shared/components/ScrollReveal'
import FeatureCard from '../../../shared/components/FeatureCard'

const HeroSection = lazy(() => import('../../../shared/components/HeroSection'))

const sectionStyles = {
  padding: '40px 24px 80px',
  maxWidth: '1280px',
  margin: '0 auto',
}

const sectionStylesTablet = `
  @media (min-width: 768px) {
    padding: 60px 40px 120px;
  }
`

const sectionStylesDesktop = `
  @media (min-width: 1440px) {
    padding: 60px 64px 120px;
  }
`

const featuresContainer = {
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
}

function HomePage() {
  return (
    <>
      <HeroSection />

      <section id="features-section" style={{ ...sectionStyles }} aria-label="Features section">
        <style>{sectionStylesTablet}</style>
        <style>{sectionStylesDesktop}</style>

        <ScrollReveal direction="up" delay={0.1}>
          <div style={{ marginBottom: '48px' }}>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '36px',
                fontWeight: 600,
                color: '#013B2D',
                letterSpacing: '-0.02em',
                lineHeight: 1.2,
              }}
            >
              Everything you need to lead
            </h2>
            <p
              style={{
                fontSize: '16px',
                color: '#55615B',
                marginTop: '12px',
                maxWidth: '480px',
              }}
            >
              Secure, role-aware access to revenue intelligence across your organization.
            </p>
          </div>
        </ScrollReveal>

        <div style={featuresContainer}>
          {FEATURES_DATA.map((feature, index) => (
            <div key={feature.id} id={feature.id}>
              <FeatureCard feature={feature} index={index} />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default HomePage
