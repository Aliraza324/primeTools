import PostList from '../../components/blog/PostList'
import PageHero from '../../components/common/PageHero'
import Seo from '../../components/common/Seo'
import { POSTS } from '../../data/blog/posts'

const Blog = () => (
  <>
    <Seo
      title="Blog"
      description="Plain guides to Amazon FBA costs, profit margin, ROI and pricing, with worked examples."
    />
    <PageHero title="Blog">
      Plain guides to Amazon FBA costs, profit and pricing, with worked examples.
    </PageHero>
    <section className="shell pb-8 sm:py-8 md:py-12">
      <PostList posts={POSTS} />
    </section>
  </>
)

export default Blog
