import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import ScrollReveal from '../../../shared/components/ScrollReveal'
import Button from '../../../shared/components/Button'
import styles from './ResourcesContent.module.scss'

const onboardingItems = [
  'First-time login instructions.',
  'Email OTP verification steps.',
  'Password creation and setup guide.',
  'Microsoft TOTP enrollment instructions.',
  'Workspace navigation overview.',
]

const executiveBullets = [
  'Access executive dashboards.',
  'Review revenue comparisons.',
  'Navigate drill-down reports.',
  'Interpret variance insights.',
]

const adminBullets = [
  'Create and manage users.',
  'Control invite-only activation.',
  'Reset Microsoft TOTP enrollment.',
  'Manage and control workspace access.',
]

const generalBullets = [
  'Sign in securely.',
  'Reset passwords.',
  'Maintain authenticator access.',
  'Access assigned workspaces.',
]

const authItems = [
  'Microsoft Authenticator setup guide.',
  'MFA re-enrollment instructions.',
  'Email OTP and password reset process.',
  'Secure credential handling policy.',
  'Account recovery steps after device changes.',
]

const platformItems = [
  'Dashboard navigation guide.',
  'Revenue comparison workflow.',
  'Filter and slicer usage guide.',
  'Drill-down analysis instructions.',
  'Workspace role permissions reference.',
]

const guidePack = [
  'Rapid product guide.',
  'Admin operations manual.',
  'MFA setup handbook.',
  'User access policy guide.',
  'Email OTP and password recovery reference sheet.',
]

const faqData = [
  {
    q: 'How do I sign in for the first time?',
    a: 'Use the admin-created account invite, complete your profile, verify the email OTP, and then enroll Microsoft TOTP before entering the platform.',
  },
  {
    q: 'What happens if I lose my authenticator device?',
    a: 'Contact your superuser, who can reset your MFA enrollment from the admin dashboard.',
  },
  {
    q: 'Can users reset their own MFA?',
    a: 'Yes. Rapid first confirms the reset request through an email OTP and then allows the user to enroll a new Microsoft TOTP device.',
  },
  {
    q: 'Where can I get login credentials?',
    a: 'Credentials are issued securely by authorized administrators only and are never displayed or distributed publicly.',
  },
]

function ResourcesContent() {
  const navigate = useNavigate()
  const handleSignIn = useCallback(() => navigate('/sign-in'), [navigate])
  const handleSupport = useCallback(() => navigate('/support'), [navigate])
  const handleFeatures = useCallback(() => navigate('/features'), [navigate])

  return (
    <div className={styles.page}>

      <section className={styles.section} id="start-using" aria-label="Start using Rapid">
        <div className={`${styles.inner} ${styles.innerGreen}`}>
          <ScrollReveal direction="up" delay={0.1}>
            <h2 className={styles.heading}>Start using Rapid with the right foundation</h2>
            <p className={styles.paragraph}>
              New users should begin with the official onboarding guide to understand the complete account activation and setup process. The onboarding resources walk users through invite-only access, account verification, authentication setup, and workspace navigation, ensuring a secure and smooth first-time experience.
            </p>
          </ScrollReveal>

          <h3 className={styles.subheading}>Platform onboarding guide includes:</h3>
          <ul className={styles.list}>
            {onboardingItems.map((item, i) => (
              <li key={i} className={styles.listItem}>
                <span className={styles.bullet} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className={styles.actionWrap}>
            <Button variant="primary" size="md" onClick={handleFeatures}>
              Download onboarding guide
            </Button>
          </div>
        </div>
      </section>

      <section className={styles.section} id="role-guides" aria-label="Role guides">
        <div className={`${styles.inner} ${styles.innerGreen}`}>
          <ScrollReveal direction="up" delay={0.1}>
            <h2 className={styles.heading}>Guidance for every user role</h2>
            <p className={styles.paragraph}>
              Rapid provides dedicated guidance tailored to the responsibilities of different user groups, ensuring that each role has access to the information and workflows relevant to their day-to-day activities.
            </p>
          </ScrollReveal>

          <div className={styles.roleGrid}>
            <div className={styles.roleCard}>
              <h3 className={styles.roleTitle}>Executive user guide</h3>
              <ul className={styles.roleList}>
                {executiveBullets.map((b, i) => (
                  <li key={i} className={styles.roleItem}>
                    <span className={styles.roleDot} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.roleCard}>
              <h3 className={styles.roleTitle}>Admin user guide</h3>
              <ul className={styles.roleList}>
                {adminBullets.map((b, i) => (
                  <li key={i} className={styles.roleItem}>
                    <span className={styles.roleDot} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.roleCard}>
              <h3 className={styles.roleTitle}>General user guide</h3>
              <ul className={styles.roleList}>
                {generalBullets.map((b, i) => (
                  <li key={i} className={styles.roleItem}>
                    <span className={styles.roleDot} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="security-docs" aria-label="Security documentation">
        <div className={`${styles.inner} ${styles.innerGreen}`}>
          <ScrollReveal direction="up" delay={0.1}>
            <h2 className={styles.heading}>Security and product documentation</h2>
            <p className={styles.paragraph}>
              A collection of authentication, security, and operational reference materials is available to help users maintain secure access and follow platform best practices.
            </p>
          </ScrollReveal>

          <div className={styles.docGrid}>
            <div className={styles.docCard}>
              <h3 className={styles.docTitle}>Authentication and security reference materials</h3>
              <ul className={styles.list}>
                {authItems.map((item, i) => (
                  <li key={i} className={styles.listItem}>
                    <span className={styles.bullet} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.docCard}>
              <h3 className={styles.docTitle}>Platform documentation for daily operations</h3>
              <ul className={styles.list}>
                {platformItems.map((item, i) => (
                  <li key={i} className={styles.listItem}>
                    <span className={styles.bullet} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="downloadable-guides" aria-label="Downloadable guides">
        <div className={`${styles.inner} ${styles.innerGreen}`}>
          <ScrollReveal direction="up" delay={0.1}>
            <h2 className={styles.heading}>Downloadable guides</h2>
            <p className={styles.paragraph}>
              A set of downloadable reference documents is available for users who want offline access to onboarding, administration, and security procedures.
            </p>
          </ScrollReveal>

          <h3 className={styles.subheading}>Guide pack contents</h3>
          <ul className={styles.list}>
            {guidePack.map((item, i) => (
              <li key={i} className={styles.listItem}>
                <span className={styles.bullet} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className={styles.actionWrap}>
            <Button variant="primary" size="md" onClick={handleFeatures}>
              Download guide pack
            </Button>
          </div>
        </div>
      </section>

      <section className={styles.section} id="faq" aria-label="Frequently asked questions">
        <div className={`${styles.inner} ${styles.innerGreen}`}>
          <ScrollReveal direction="up" delay={0.1}>
            <h2 className={styles.heading}>Frequently asked questions</h2>
          </ScrollReveal>

          <div className={styles.faqList}>
            {faqData.map((item, i) => (
              <div key={i} className={styles.faqItem}>
                <h3 className={styles.faqQuestion}>{item.q}</h3>
                <p className={styles.faqAnswer}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} id="training-support" aria-label="Training and adoption support">
        <div className={`${styles.inner} ${styles.innerGreen}`}>
          <ScrollReveal direction="up" delay={0.1}>
            <h2 className={styles.heading}>Training and adoption support</h2>
            <p className={styles.paragraph}>
              Rapid resources support platform rollout and long-term adoption across teams through structured onboarding materials, internal checklists, administrator references, and operational guidance. These materials are intended to help organizations maintain consistent processes and encourage confident platform usage from the first login onward.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <h3 className={styles.subheading}>Everything needed to work confidently in Rapid</h3>
            <p className={styles.paragraph}>
              From first-time sign in to advanced administrative operations, each resource has been organized to help users work securely, efficiently, and with confidence. The combination of onboarding guides, security documentation, operational references, and role-specific materials ensures that individuals and teams have access to the information they need throughout their Rapid experience.
            </p>
          </ScrollReveal>

          <div className={styles.quickActions}>
            <Button variant="primary" size="lg" onClick={handleSignIn}>
              Open sign-in page
            </Button>
            <Button variant="secondary" size="lg" onClick={handleSupport}>
              Contact support
            </Button>
          </div>
        </div>
      </section>

    </div>
  )
}

export default ResourcesContent
