import LegalPage from '../../components/legal/LegalPage'
import { BLOCKS, UPDATED } from '../../data/legal/cookies'

const Cookies = () => (
  <LegalPage
    title="Cookie Policy"
    description="How PrimeToolPro uses cookies and how you can control them."
    updated={UPDATED}
    blocks={BLOCKS}
  />
)

export default Cookies
