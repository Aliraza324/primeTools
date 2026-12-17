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
      className="grid gap-8 rounded-2xl bg-navy p-7 text-white sm:p-10 lg:grid-cols-[1.6fr_1fr] lg:items-end"
    >
      <div>
        <AnimatedIcon icon={icon} size={52} className="text-sky" />
        <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance md:text-4xl">{name}</h2>
        <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-white/80">{description}</p>
        <span className="mt-7 inline-flex min-h-13 items-center gap-2.5 rounded-lg bg-brand px-7 font-semibold">
          {action}
          <AnimatedIcon icon={ArrowRightIcon} size={20} />
        </span>
      </div>
      <ul className="border-t border-white/20">
        {facts.map((fact) => (
          <li key={fact} className="border-b border-white/20 py-3 text-white/85">{fact}</li>
        ))}
      </ul>
    </Link>
  </motion.div>
)

const ToolList = () => (
  <section className="shell py-14 md:py-20">
    <motion.div {...onLoad} variants={fadeUp(0.1)} className="grid gap-6">
      {TOOLS.map((tool) => <ToolCard key={tool.to} {...tool} />)}
    </motion.div>
  </section>
)

export default ToolList
