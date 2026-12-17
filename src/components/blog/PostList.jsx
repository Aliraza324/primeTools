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
      className="group grid gap-4 border-b border-line py-6 sm:gap-6 sm:py-8 md:grid-cols-[1fr_1.7fr] md:gap-12 md:py-10"
    >
      <div className="flex flex-col justify-end rounded-xl bg-navy p-5 text-white transition-colors group-hover:bg-brand sm:min-h-44 sm:p-6">
        <p className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{figure.value}</p>
        <p className="mt-1 text-[15px] text-white/85 sm:mt-2 sm:text-base">{figure.label}</p>
      </div>
      <div className="self-center">
        <time dateTime={date} className="text-sm text-muted sm:text-base">{formatDate(date)}</time>
        <h2 className="mt-1 text-xl leading-tight sm:mt-2 sm:text-2xl font-bold tracking-tight text-balance group-hover:text-brand md:text-3xl">
          {title}
        </h2>
        <p className="mt-2 max-w-[58ch] text-[15px] sm:mt-3 sm:text-lg leading-relaxed text-muted">{excerpt}</p>
        <span className="mt-3 inline-flex sm:mt-4 items-center gap-2 font-semibold text-brand">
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
