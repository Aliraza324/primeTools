import LegalPage from '../../components/legal/LegalPage'
import { BLOCKS, UPDATED } from '../../data/legal/terms'

const Terms = () => (
  <LegalPage
    title="Terms of Service"
    description="The terms that apply when you use PrimeToolPro and its tools."
    updated={UPDATED}
    blocks={BLOCKS}
  />
)

export default Terms
