import { motion } from 'motion/react'
import { useCountUp } from '../../animations/animation'
import { formatMoney, formatPercent } from '../../utils/fba'
import FeeBar from './FeeBar'

const rowsFor = (result) => [
  ['Profit margin', formatPercent(result.margin)],
  ['ROI (return on total cost)', formatPercent(result.roi)],
  ['Break-even selling price', result.breakEven === null ? 'Not available' : formatMoney(result.breakEven)],
  ['Referral fee', formatMoney(result.referralFee)],
  ['Total Amazon fees', formatMoney(result.amazonFees)],
  ['Total cost per unit', formatMoney(result.totalCost)],
]

const ProfitFigure = ({ profit }) => {
  const text = useCountUp(profit, formatMoney)
  const isLoss = profit < 0

  return (
    <div>
      <p className="font-medium text-white/80 sm:text-lg">
        {isLoss ? 'Net loss per unit' : 'Net profit per unit'}
      </p>
      <motion.p
        aria-hidden="true"
        className={`mt-1 text-5xl font-bold tracking-tight [overflow-wrap:anywhere] sm:text-7xl ${isLoss ? 'text-red-300' : ''}`}
      >
        {text}
      </motion.p>
      <p className="sr-only" aria-live="polite">{formatMoney(profit)}</p>
    </div>
  )
}

const FbaResults = ({ result }) => (
  <div className="lg:sticky lg:top-28">
    <h3 className="sr-only">Your results</h3>
    {result ? (
      <>
        <ProfitFigure profit={result.profit} />
        <FeeBar result={result} />
        <dl className="mt-5 border-t sm:mt-8 border-white/20">
          {rowsFor(result).map(([label, value]) => (
            <div key={label} className="flex items-baseline justify-between gap-4 border-b border-white/20 py-2.5 sm:py-3">
              <dt className="text-white/80">{label}</dt>
              <dd className="text-right font-semibold sm:text-lg tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </>
    ) : (
      <p role="status" className="text-2xl font-semibold text-balance">
        Fix the highlighted fields to see your profit.
      </p>
    )}
    <p className="mt-6 text-sm leading-relaxed text-white/70">
      Estimates only. Enter the applicable current Amazon US fees for your product. Storage is
      treated as a per-unit cost for the period you enter. This estimate does not include every
      possible charge, tax, advertising cost, returns, refunds or other account-specific expenses.
    </p>
  </div>
)

export default FbaResults
