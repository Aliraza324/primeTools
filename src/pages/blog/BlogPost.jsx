import { useParams } from 'react-router-dom'
import PostBody from '../../components/blog/PostBody'
import PostList from '../../components/blog/PostList'
import Heading from '../../components/common/Heading'
import PageHero from '../../components/common/PageHero'
import Seo from '../../components/common/Seo'
import { formatDate, POSTS } from '../../data/blog/posts'
import NotFound from '../notfound/NotFound'

const BlogPost = () => {
  const { slug } = useParams()
  const post = POSTS.find((item) => item.slug === slug)
  if (!post) return <NotFound />

  return (
    <>
      <Seo title={post.title} description={post.excerpt} />
      <PageHero key={slug} title={post.title}>{formatDate(post.date)}</PageHero>
      <PostBody blocks={post.blocks} />
      <section className="border-t border-line">
        <div className="shell pt-9 pb-8 sm:pt-14">
          <Heading title="More articles" />
          <PostList posts={POSTS.filter((item) => item !== post)} />
        </div>
      </section>
    </>
  )
}

export default BlogPost
