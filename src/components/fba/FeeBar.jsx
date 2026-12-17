import { motion } from 'motion/react'
import { growTo } from '../../animations/animation'
import { formatMoney } from '../../utils/fba'

const MIN_LABEL_SHARE = 13

// Splits the selling price into costs, fees and profit.
// At a loss there is no profit part, so it splits the total cost instead.
const FeeBar = ({ result }) => {
  const { price, productCosts, amazonFees, totalCost, profit } = result
  const isLoss = profit < 0
  const whole = isLoss ? totalCost : price
  if (whole <= 0) return null

  const parts = [
    { name: 'Product costs', amount: productCosts, fill: 'bg-part-product' },
    { name: 'Amazon fees', amount: amazonFees, fill: 'bg-part-fees' },
    { name: 'Profit', amount: Math.max(profit, 0), fill: 'bg-part-profit' },
  ]
    .filter(({ amount }) => amount > 0)
    .map((part) => ({ ...part, share: (part.amount / whole) * 100 }))

  return (
    <figure className="mt-5 sm:mt-7">
      <figcaption className="text-[15px] text-white/80">
        {isLoss
          ? `Your costs are ${formatMoney(-profit)} more than the ${formatMoney(price)} selling price.`
          : `Where the ${formatMoney(price)} goes`}
      </figcaption>
      <div className="mt-2.5 flex h-7 gap-0.5">
        {parts.map(({ name, amount, share, fill }) => (
          <motion.div
            key={name}
            {...growTo(share)}
            role="img"
            aria-label={`${name}: ${formatMoney(amount)}, ${share.toFixed(0)}%`}
            title={`${name}: ${formatMoney(amount)} (${share.toFixed(0)}%)`}
            className={`flex items-center overflow-hidden rounded-sm text-sm font-semibold text-navy ${fill}`}
          >
            {share >= MIN_LABEL_SHARE && <span className="pl-2">{share.toFixed(0)}%</span>}
          </motion.div>
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-3.5 gap-y-1.5 text-[13px] text-white/85 sm:gap-x-5 sm:text-sm">
        {parts.map(({ name, fill }) => (
          <li key={name} className="flex items-center gap-1.5">
            <span className={`size-3 rounded-xs ${fill}`} />
            {name}
          </li>
        ))}
      </ul>
    </figure>
  )
}

export default FeeBar
