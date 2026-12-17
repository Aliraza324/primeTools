import { motion } from 'motion/react'
import { fadeUp, inView, stagger } from '../../animations/animation'
import Heading from '../common/Heading'

const STEPS = [
  'Enter your product selling price.',
  'Add your product cost and shipping cost.',
  'Enter the Amazon referral fee and FBA fulfillment fee.',
  'Add storage and any other extra costs.',
  'Read your net profit, profit margin, ROI and break-even price straight away.',
]

const HowToUse = () => (
  <section className="shell py-16 md:py-24">
    <Heading title="How to use the Amazon FBA calculator" />
    <motion.ol
      {...inView}
      variants={stagger(0.08)}
      className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5"
    >
      {STEPS.map((step, index) => (
        <motion.li
          key={step}
          variants={fadeUp()}
          className="flex gap-5 border-t-2 border-ink py-5 lg:block"
        >
          <span aria-hidden="true" className="w-8 shrink-0 text-4xl leading-none font-bold text-brand lg:text-5xl">
            {index + 1}
          </span>
          <p className="leading-relaxed font-medium lg:mt-5">{step}</p>
        </motion.li>
      ))}
    </motion.ol>
  </section>
)

export default HowToUse
