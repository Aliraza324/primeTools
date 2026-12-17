import { motion } from 'motion/react'
import { fadeUp, inView, stagger } from '../../animations/animation'
import { AnimatedIcon, CircleCheckIcon } from '../../icons/icons'
import Button from '../common/Button'
import Heading from '../common/Heading'

const PROMISES = [
  ['100% free tools', 'No hidden fees, no “pro” tier.'],
  ['No signup required', 'Use them instantly, no email needed.'],
  ['Local processing', 'What you enter is worked out in your browser.'],
  ['Mobile-friendly', 'Built to work on any screen size.'],
]

const AboutPromises = () => (
  <section className="bg-navy text-white">
    <div className="shell py-10 sm:py-16 md:py-24">
      <Heading title="Why choose PrimeToolPro" />
      <motion.ul
        {...inView}
        variants={stagger(0.08)}
        className="mt-6 grid sm:mt-10 gap-x-12 border-t border-white/20 md:grid-cols-2"
      >
        {PROMISES.map(([title, text]) => (
          <motion.li
            key={title}
            variants={fadeUp()}
            data-icon-parent
            className="flex gap-4 border-b border-white/20 py-4 sm:py-6"
          >
            <AnimatedIcon icon={CircleCheckIcon} size={28} className="text-sky" />
            <div>
              <h3 className="text-[17px] font-semibold sm:text-xl">{title}</h3>
              <p className="mt-0.5 text-[15px] text-white/75 sm:mt-1 sm:text-base">{text}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
      <Button to="/tools" className="mt-7 w-full sm:mt-10 sm:w-auto">Explore tools</Button>
    </div>
  </section>
)

export default AboutPromises
