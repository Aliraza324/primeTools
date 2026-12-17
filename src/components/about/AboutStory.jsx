import { motion } from 'motion/react'
import { fadeUp, inView } from '../../animations/animation'
import Heading from '../common/Heading'

const STORY = [
  {
    title: 'Who we are',
    text: [
      'PrimeToolPro is a free online tools platform. We believe essential digital tools should be fast, private and accessible to everyone, without paywalls.',
      'Our first tool is the Amazon FBA Profit Calculator. It helps Amazon sellers see their fees, costs and profit before they commit to a product.',
    ],
  },
  {
    title: 'Our mission',
    text: [
      'To give everyone access to professional digital tools through a powerful, private and permanently free platform that makes complex tasks simple.',
    ],
  },
]

const AboutStory = () => (
  <section className="shell divide-y divide-line py-2 sm:py-6 md:py-10">
    {STORY.map(({ title, text }) => (
      <motion.div
        key={title}
        {...inView}
        variants={fadeUp()}
        className="grid gap-3 py-7 sm:gap-5 sm:py-10 md:py-14 lg:grid-cols-[1fr_1.7fr] lg:gap-16"
      >
        <Heading title={title} />
        <div className="max-w-[62ch] space-y-4 leading-relaxed text-muted sm:space-y-5 sm:text-lg">
          {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </motion.div>
    ))}
  </section>
)

export default AboutStory
