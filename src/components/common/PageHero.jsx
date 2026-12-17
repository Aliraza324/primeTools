import { motion } from 'motion/react'
import { fadeUp, onLoad } from '../../animations/animation'
import Heading from './Heading'
import Pixels from './Pixels'

const PageHero = ({ title, children }) => (
  <section className="relative overflow-hidden bg-brand text-white">
    <Pixels className="right-[6%] bottom-0 hidden text-sky lg:block" />
    <motion.div {...onLoad} variants={fadeUp()} className="shell relative py-8 sm:py-14 md:py-20">
      <Heading as="h1" title={title} className="lg:max-w-3xl">
        {children}
      </Heading>
    </motion.div>
  </section>
)

export default PageHero
