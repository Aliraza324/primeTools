import { motion } from 'motion/react'
import { fadeUp, onLoad, useCountUp } from '../../animations/animation'
import { calculate, DEFAULTS, formatMoney, formatPercent } from '../../utils/fba'

const result = calculate(DEFAULTS)

const LINES = [
  ['Product cost', DEFAULTS.cost],
  ['Inbound shipping', DEFAULTS.shipping],
  [`Referral fee (${DEFAULTS.referral}%)`, result.referralFee],
  ['FBA fulfillment', DEFAULTS.fba],
  ['Storage', DEFAULTS.storage],
].map(([label, amount]) => [label, `−${formatMoney(Number(amount))}`])

// The calculator's example product, printed as a receipt.
const HeroReceipt = () => {
  const profit = useCountUp(result.profit, formatMoney, 1.4, 0.5)

  return (
    <motion.div {...onLoad} variants={fadeUp(0.2, 0.8)} className="w-full max-w-[25rem] drop-shadow-2xl">
      <div className="receipt-edge bg-white px-5 pt-6 sm:px-8 sm:pt-8">
        <p className="text-sm text-muted">Example: one unit on Amazon US</p>
        <div className="mt-3 flex items-baseline justify-between gap-4 border-b-2 border-ink pb-3 sm:pb-4">
          <span className="text-lg font-semibold">Selling price</span>
          <span className="text-2xl font-bold tabular-nums">{formatMoney(result.price)}</span>
        </div>
        <dl className="border-b-2 border-dashed border-line py-3">
          {LINES.map(([label, amount]) => (
            <div key={label} className="flex justify-between gap-4 py-1 text-[15px] text-muted sm:py-1.5 sm:text-base">
              <dt>{label}</dt>
              <dd className="tabular-nums">{amount}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 font-semibold sm:mt-5">You keep</p>
        <motion.p aria-hidden="true" className="text-5xl font-bold tracking-tight text-brand sm:text-6xl">
          {profit}
        </motion.p>
        <p className="sr-only">{formatMoney(result.profit)}</p>
        <p className="mt-3 text-muted">
          {formatPercent(result.margin)} margin, {formatPercent(result.roi)} ROI
        </p>
      </div>
    </motion.div>
  )
}

export default HeroReceipt
