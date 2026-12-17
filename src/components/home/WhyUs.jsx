import { motion } from 'motion/react'
import { fadeUp, inView, stagger } from '../../animations/animation'
import {
  AnimatedIcon,
  CircleDollarSignIcon,
  ShieldCheckIcon,
  SmartphoneChargingIcon,
  UserCheckIcon,
} from '../../icons/icons'
import Heading from '../common/Heading'

const REASONS = [
  {
    icon: CircleDollarSignIcon,
    title: 'Completely free',
    text: 'No hidden fees and no “pro” tier.',
  },
  {
    icon: UserCheckIcon,
    title: 'No signup',
    text: 'Open the page and start. We don’t ask for an email.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Your numbers stay with you',
    text: 'The calculation runs in your browser, so your costs are never sent to us.',
  },
  {
    icon: SmartphoneChargingIcon,
    title: 'Works on your phone',
    text: 'Check a product’s profit wherever you are sourcing it.',
  },
]

const WhyUs = () => (
  <section className="border-t border-line">
    <div className="shell grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
      <Heading title="Why use PrimeToolPro?">
        Make smarter pricing decisions and understand your potential earnings before selling on
        Amazon.
      </Heading>
      <motion.ul {...inView} variants={stagger(0.08)} className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
        {REASONS.map(({ icon, title, text }) => (
          <motion.li key={title} variants={fadeUp()} data-icon-parent>
            <AnimatedIcon icon={icon} size={36} className="text-brand" />
            <h3 className="mt-3 text-xl font-semibold">{title}</h3>
            <p className="mt-1.5 leading-relaxed text-muted">{text}</p>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  </section>
)

export default WhyUs
