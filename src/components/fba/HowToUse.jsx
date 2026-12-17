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

// A line joins the numbers: downwards on small screens, across on large ones.
const LINE =
  'before:absolute before:top-0 before:-bottom-6 before:left-[21px] before:w-0.5 before:bg-line last:before:hidden lg:before:top-[27px] lg:before:-right-8 lg:before:bottom-auto lg:before:left-0 lg:before:h-0.5 lg:before:w-auto'

const HowToUse = () => (
  <section className="shell py-10 sm:py-16 md:py-24">
    <Heading title="How to use the Amazon FBA calculator" />
    <motion.ol
      {...inView}
      variants={stagger(0.08)}
      className="mt-7 grid gap-6 sm:mt-10 lg:mt-14 lg:grid-cols-5 lg:gap-8"
    >
      {STEPS.map((step, index) => (
        <motion.li
          key={step}
          variants={fadeUp()}
          className={`relative flex items-center gap-4 lg:block ${LINE}`}
        >
          <span
            aria-hidden="true"
            className="relative grid size-11 shrink-0 place-items-center rounded-full bg-brand text-lg font-bold text-white ring-8 ring-white lg:size-14 lg:text-2xl"
          >
            {index + 1}
          </span>
          <p className="leading-normal font-medium sm:text-lg lg:mt-6">{step}</p>
        </motion.li>
      ))}
    </motion.ol>
  </section>
)

export default HowToUse
