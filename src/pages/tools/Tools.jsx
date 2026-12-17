import PageHero from '../../components/common/PageHero'
import Seo from '../../components/common/Seo'
import SuggestTool from '../../components/common/SuggestTool'
import ToolList from '../../components/tools/ToolList'

const Tools = () => (
  <>
    <Seo
      title="Free Online Tools"
      description="Free PrimeToolPro tools that run in your browser, with no signup. Start with the Amazon FBA Profit Calculator."
    />
    <PageHero title="Free online tools">
      Every tool here is free, needs no signup and runs in your browser.
    </PageHero>
    <ToolList />
    <SuggestTool />
  </>
)

export default Tools
