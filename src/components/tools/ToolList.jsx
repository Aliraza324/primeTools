import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { fadeUp, hoverLift, onLoad } from '../../animations/animation'
import { TOOLS } from '../../data/tools'
import { AnimatedIcon, ArrowRightIcon } from '../../icons/icons'

const ToolCard = ({ name, to, icon, description, facts, action }) => (
  <motion.div {...hoverLift}>
    <Link
      to={to}
      data-icon-parent
      className="grid gap-5 rounded-xl bg-navy p-5 text-white sm:gap-8 sm:rounded-2xl sm:p-10 lg:grid-cols-[1.6fr_1fr] lg:items-end"
    >
      <div>
        <div className="flex items-center gap-3.5 sm:block">
          <AnimatedIcon icon={icon} size={52} className="text-sky max-sm:[&>svg]:size-10" />
          <h2 className="text-xl leading-tight font-bold tracking-tight text-balance sm:mt-5 sm:text-3xl md:text-4xl">
            {name}
          </h2>
        </div>
        <p className="mt-3.5 max-w-[52ch] text-[15px] leading-relaxed text-white/80 sm:mt-4 sm:text-lg">{description}</p>
        <span className="mt-5 flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-brand px-7 font-semibold sm:mt-7 sm:inline-flex sm:min-h-13">
          {action}
          <AnimatedIcon icon={ArrowRightIcon} size={20} />
        </span>
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm sm:block sm:border-t sm:border-white/20 sm:text-base">
        {facts.map((fact) => (
          <li key={fact} className="text-white/75 sm:border-b sm:border-white/20 sm:py-3 sm:text-white/85">{fact}</li>
        ))}
      </ul>
    </Link>
  </motion.div>
)

const ToolList = () => (
  <section className="shell py-6 sm:py-14 md:py-20">
    <motion.div {...onLoad} variants={fadeUp(0.1)} className="grid gap-6">
      {TOOLS.map((tool) => <ToolCard key={tool.to} {...tool} />)}
    </motion.div>
  </section>
)

export default ToolList
