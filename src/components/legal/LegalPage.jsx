import ContentBlocks from '../common/ContentBlocks'
import PageHero from '../common/PageHero'
import Seo from '../common/Seo'

const LegalPage = ({ title, description, updated, blocks }) => (
  <>
    <Seo title={title} description={description} />
    <PageHero title={title}>{updated}</PageHero>
    <section className="shell py-8 sm:py-14 md:py-20">
      <ContentBlocks blocks={blocks} />
    </section>
  </>
)

export default LegalPage
