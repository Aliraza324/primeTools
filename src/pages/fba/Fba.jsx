import Faq from '../../components/common/Faq'
import Seo from '../../components/common/Seo'
import SuggestTool from '../../components/common/SuggestTool'
import FbaCalculator from '../../components/fba/FbaCalculator'
import HowToUse from '../../components/fba/HowToUse'
import { FBA_FAQS } from '../../data/faqs'

const Fba = () => (
  <>
    <Seo
      title="Amazon FBA Profit Calculator"
      description="Calculate your Amazon FBA fees, product costs, net profit and ROI instantly. Free for Amazon US sellers, no signup."
    />
    <FbaCalculator headingAs="h1" />
    <HowToUse />
    <div className="border-t border-line">
      <Faq title="Calculator questions" items={FBA_FAQS} />
    </div>
    <SuggestTool />
  </>
)

export default Fba
