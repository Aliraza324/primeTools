import { motion } from 'motion/react'
import { fadeUp, onLoad, stagger } from '../../animations/animation'
import { ArrowRightIcon, AnimatedIcon } from '../../icons/icons'
import Button from '../common/Button'
import HeroPixels from './HeroPixels'
import HeroReceipt from './HeroReceipt'

const Hero = () => (
  <section className="relative overflow-hidden bg-navy text-white">
    <div className="shell grid lg:min-h-[min(44rem,calc(100vh-5rem))] lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      <motion.div
        {...onLoad}
        variants={stagger(0.1)}
        className="relative z-10 flex flex-col items-start justify-center py-9 sm:py-14 md:py-20 lg:max-w-[36rem]"
      >
        <motion.h1
          variants={fadeUp()}
          className="text-[2.1rem] leading-[1.08] font-bold tracking-tight text-balance sm:text-6xl sm:leading-[1.05]"
        >
          Know your profit before you sell
        </motion.h1>
        <motion.p variants={fadeUp()} className="mt-4 max-w-[46ch] text-base leading-relaxed text-white/80 sm:mt-6 sm:text-lg">
          PrimeToolPro makes free online tools that run in your browser. Start with the Amazon FBA
          calculator: enter your costs and see fees, net profit and ROI instantly.
        </motion.p>
        <motion.div variants={fadeUp()} className="mt-6 flex sm:mt-9 w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button href="#calculator">
            Calculate my profit
            <AnimatedIcon icon={ArrowRightIcon} size={20} />
          </Button>
          <Button to="/tools" variant="outlineLight">See all tools</Button>
        </motion.div>
      </motion.div>

      <div className="relative -mx-4 flex items-center justify-center px-4 pt-4 pb-12 sm:-mx-8 sm:pt-8 sm:pb-16 lg:static lg:mx-0 lg:justify-end lg:px-0 lg:py-12">
        <HeroPixels />
        <div className="relative flex w-full justify-center text-ink lg:justify-end">
          <HeroReceipt />
        </div>
      </div>
    </div>
  </section>
)

export default Hero
