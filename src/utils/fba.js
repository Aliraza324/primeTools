// Amazon FBA profit maths. Same inputs, defaults and formula as the live site.

const MAX_AMOUNT = 1_000_000

export const FIELD_GROUPS = [
  {
    title: 'Product costs',
    fields: [
      { name: 'price', label: 'Selling price', unit: '$' },
      { name: 'cost', label: 'Product cost per unit', unit: '$' },
      { name: 'shipping', label: 'Inbound shipping per unit', unit: '$' },
      { name: 'other', label: 'Other costs per unit', unit: '$' },
    ],
  },
  {
    title: 'Amazon fees',
    fields: [
      {
        name: 'referral',
        label: 'Referral fee',
        unit: '%',
        hint: 'The current rate for your product category.',
      },
      {
        name: 'fba',
        label: 'FBA fulfillment fee per unit',
        unit: '$',
        hint: 'Depends on product size and shipping weight.',
      },
      {
        name: 'storage',
        label: 'Storage fee per unit',
        unit: '$',
        hint: 'For the period you want to estimate.',
      },
    ],
  },
]

export const DEFAULTS = {
  price: '29.99',
  cost: '8',
  shipping: '1',
  other: '0',
  referral: '15',
  fba: '4.5',
  storage: '0.1',
}

const checkField = (name, raw) => {
  const value = Number(raw)
  if (raw.trim() === '' || !Number.isFinite(value)) return 'Enter a number.'
  if (value < 0) return 'Enter 0 or more.'
  if (name === 'referral' && value > 100) return 'Enter 100% or less.'
  if (value > MAX_AMOUNT) return 'Enter 1,000,000 or less.'
  return null
}

// { price: 'Enter a number.' }, or an empty object when everything is valid
export const validate = (values) =>
  Object.fromEntries(
    Object.entries(values)
      .map(([name, raw]) => [name, checkField(name, raw)])
      .filter(([, error]) => error),
  )

export const calculate = (values) => {
  const { price, cost, shipping, other, referral, fba, storage } =
    Object.fromEntries(Object.entries(values).map(([k, v]) => [k, Number(v)]))

  const rate = referral / 100
  const referralFee = price * rate
  const amazonFees = referralFee + fba + storage
  const productCosts = cost + shipping + other
  const totalCost = productCosts + amazonFees
  const profit = price - totalCost

  return {
    price,
    referralFee,
    amazonFees,
    productCosts,
    totalCost,
    profit,
    margin: price > 0 ? (profit / price) * 100 : 0,
    roi: totalCost > 0 ? (profit / totalCost) * 100 : 0,
    breakEven: rate < 1 ? (productCosts + fba + storage) / (1 - rate) : null,
  }
}

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export const formatMoney = (value) => usd.format(value)
// The replace avoids showing "-0.00%" for tiny losses.
export const formatPercent = (value) => `${value.toFixed(2).replace(/^-(0\.00)$/, '$1')}%`
