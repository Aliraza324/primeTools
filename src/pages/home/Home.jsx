import Faq from '../../components/common/Faq'
import Seo from '../../components/common/Seo'
import SuggestTool from '../../components/common/SuggestTool'
import FbaCalculator from '../../components/fba/FbaCalculator'
import HowToUse from '../../components/fba/HowToUse'
import Hero from '../../components/home/Hero'
import WhyUs from '../../components/home/WhyUs'
import { FBA_FAQS } from '../../data/faqs'

const Home = () => (
  <>
    <Seo
      title="PrimeToolPro - Free Online Tools & Amazon FBA Profit Calculator"
      description="Free online tools that run in your browser. Work out Amazon FBA fees, net profit, margin and ROI per unit before you sell. No signup."
    />
    <Hero />
    <FbaCalculator />
    <HowToUse />
    <WhyUs />
    <div className="border-t border-line">
      <Faq title="Frequently asked questions" items={FBA_FAQS} />
    </div>
    <SuggestTool />
  </>
)

export default Home
