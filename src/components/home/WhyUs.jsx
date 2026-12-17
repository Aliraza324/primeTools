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
    <div className="shell grid gap-7 py-10 sm:gap-10 sm:py-16 md:py-24 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
      <Heading title="Why use PrimeToolPro?">
        Make smarter pricing decisions and understand your potential earnings before selling on
        Amazon.
      </Heading>
      <motion.ul {...inView} variants={stagger(0.08)} className="grid gap-x-10 gap-y-5 sm:gap-y-9 sm:grid-cols-2">
        {REASONS.map(({ icon, title, text }) => (
          <motion.li key={title} variants={fadeUp()} data-icon-parent className="flex gap-4 sm:block">
            <AnimatedIcon icon={icon} size={36} className="text-brand max-sm:[&>svg]:size-7" />
            <div>
              <h3 className="text-[17px] font-semibold sm:mt-3 sm:text-xl">{title}</h3>
              <p className="mt-0.5 text-[15px] leading-relaxed text-muted sm:mt-1.5 sm:text-base">{text}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  </section>
)

export default WhyUs
