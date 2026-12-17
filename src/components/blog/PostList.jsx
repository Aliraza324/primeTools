import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { fadeUp, inView } from '../../animations/animation'
import { formatDate } from '../../data/blog/posts'
import { AnimatedIcon, ArrowRightIcon } from '../../icons/icons'

const PostRow = ({ slug, title, date, excerpt, figure }) => (
  <motion.li {...inView} variants={fadeUp()}>
    <Link
      to={`/blog/${slug}`}
      data-icon-parent
      className="group grid gap-6 border-b border-line py-8 md:grid-cols-[1fr_1.7fr] md:gap-12 md:py-10"
    >
      <div className="flex min-h-44 flex-col justify-end rounded-xl bg-navy p-6 text-white transition-colors group-hover:bg-brand">
        <p className="text-5xl font-bold tracking-tight lg:text-6xl">{figure.value}</p>
        <p className="mt-2 text-white/85">{figure.label}</p>
      </div>
      <div className="self-center">
        <time dateTime={date} className="text-muted">{formatDate(date)}</time>
        <h2 className="mt-2 text-2xl leading-tight font-bold tracking-tight text-balance group-hover:text-brand md:text-3xl">
          {title}
        </h2>
        <p className="mt-3 max-w-[58ch] text-lg leading-relaxed text-muted">{excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-2 font-semibold text-brand">
          Read article
          <AnimatedIcon icon={ArrowRightIcon} size={20} />
        </span>
      </div>
    </Link>
  </motion.li>
)

const PostList = ({ posts }) => (
  <ul>
    {posts.map((post) => <PostRow key={post.slug} {...post} />)}
  </ul>
)

export default PostList
