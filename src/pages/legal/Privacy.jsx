import LegalPage from '../../components/legal/LegalPage'
import { BLOCKS, UPDATED } from '../../data/legal/privacy'

const Privacy = () => (
  <LegalPage
    title="Privacy Policy"
    description="How PrimeToolPro protects your data and privacy."
    updated={UPDATED}
    blocks={BLOCKS}
  />
)

export default Privacy
