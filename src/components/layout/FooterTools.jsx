import { Link } from 'react-router-dom'
import { TOOLS } from '../../data/tools'
import { AnimatedIcon, ArrowRightIcon } from '../../icons/icons'

// One tool fills the row; more tools share it.
const FooterTools = () => (
  <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,30rem),1fr))] gap-3">
    {TOOLS.map(({ name, to, icon, action, facts }) => (
      <li key={to}>
        <Link
          to={to}
          data-icon-parent
          className="group flex h-full items-center gap-4 rounded-lg bg-white/[0.07] p-4 transition-colors hover:bg-brand sm:gap-6 sm:p-6"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-md bg-brand transition-colors group-hover:bg-white group-hover:text-brand sm:size-14">
            <AnimatedIcon icon={icon} size={28} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block leading-snug font-semibold sm:text-xl">{name}</span>
            <span className="mt-1 hidden flex-wrap gap-x-6 text-white/75 group-hover:text-white lg:flex">
              {facts.map((fact) => (
                <span key={fact}>{fact}</span>
              ))}
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-2.5 font-semibold">
            <span className="hidden md:inline">{action}</span>
            <AnimatedIcon icon={ArrowRightIcon} size={22} />
          </span>
        </Link>
      </li>
    ))}
  </ul>
)

export default FooterTools
