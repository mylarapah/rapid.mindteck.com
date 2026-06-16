import AccessHelpCard from '../components/AccessHelpCard'
import BeforeContactingSupport from '../components/BeforeContactingSupport'
import ResponseExpectations from '../components/ResponseExpectations'
import SecurityNotice from '../components/SecurityNotice'
import SupportContactCard from '../components/SupportContactCard'
import SupportHelpGrid from '../components/SupportHelpGrid'
import SupportHero from '../components/SupportHero'

function SupportPage() {
  return (
    <>
      {/* Hero & Security */}
      <SupportHero />
      <SecurityNotice />

      {/* Access Assistance */}
      <AccessHelpCard />
      <BeforeContactingSupport />
      <ResponseExpectations />

      {/* Support Topics & Contact */}
      <SupportHelpGrid />
      <SupportContactCard />
    </>
  )
}

export default SupportPage
