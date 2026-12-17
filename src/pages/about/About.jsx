import AboutPromises from '../../components/about/AboutPromises'
import AboutStory from '../../components/about/AboutStory'
import PageHero from '../../components/common/PageHero'
import Seo from '../../components/common/Seo'
import SuggestTool from '../../components/common/SuggestTool'

const About = () => (
  <>
    <Seo
      title="About Us"
      description="PrimeToolPro is a free online tools platform. Fast, private tools that run in your browser, with no signup."
    />
    <PageHero title="About PrimeToolPro">
      Free online tools that are fast, private and open to everyone.
    </PageHero>
    <AboutStory />
    <AboutPromises />
    <SuggestTool />
  </>
)

export default About
