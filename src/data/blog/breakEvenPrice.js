const post = {
  slug: 'amazon-fba-break-even-price',
  title: 'How low can you price? Finding your FBA break-even point',
  date: '2026-12-17',
  excerpt:
    'A 20% discount can cut your profit by 43%. Know your lowest safe price before you run a deal.',
  figure: { value: '$16.00', label: 'break-even on a $29.99 product' },
  blocks: [
    {
      type: 'p',
      text: 'Your break-even price is the price at which you make nothing and lose nothing. Any sale below it costs you money. It is worth knowing before you run a coupon, join a deal or follow a competitor’s price down.',
    },
    { type: 'h2', text: 'Why you cannot just add up your costs' },
    {
      type: 'p',
      text: 'The referral fee is a percentage, so it changes with the price. If your fixed costs are $13.60 and you sell at $13.60, Amazon still takes its 15% and you lose $2.04. The formula has to allow for that:',
    },
    { type: 'formula', text: 'Break-even = fixed costs ÷ (1 − referral rate)' },
    {
      type: 'p',
      text: 'Fixed costs are everything that stays the same at any price: product, shipping, FBA fulfillment, storage and other costs. With $13.60 of fixed costs and a 15% referral fee, that is $13.60 ÷ 0.85 = **$16.00**.',
    },
    { type: 'h2', text: 'What a discount really costs' },
    { type: 'p', text: 'Here is the same product, which normally sells for $29.99, at different discounts:' },
    {
      type: 'table',
      head: ['Discount', 'Price', 'Profit per unit'],
      rows: [
        ['None', '$29.99', '$11.89'],
        ['20% off', '$23.99', '$6.79'],
        ['30% off', '$20.99', '$4.24'],
        ['40% off', '$17.99', '$1.69'],
        ['50% off', '$15.00', '**−$0.85**'],
      ],
    },
    {
      type: 'p',
      text: 'At 20% off, profit falls by 43%. You would need to sell about 75% more units just to earn the same total as before.',
    },
    { type: 'h2', text: 'Setting a price that hits your target margin' },
    { type: 'p', text: 'You can use the same idea to find the price for a margin you want:' },
    { type: 'formula', text: 'Price = fixed costs ÷ (1 − referral rate − target margin)' },
    {
      type: 'p',
      text: 'For a 25% margin, that is $13.60 ÷ (1 − 0.15 − 0.25) = **$22.67**. This is a useful floor for planned promotions.',
    },
    { type: 'h2', text: 'Remember your ad spend' },
    {
      type: 'p',
      text: 'Advertising raises your break-even price too. Add $3 of ads per unit to this example and break-even moves from $16.00 to $19.53. At 40% off, you would now be losing money on every sale.',
    },
    {
      type: 'p',
      text: 'The [FBA profit calculator](/amazon-fba-profit-calculator) shows your break-even price as you type. Put your ad cost per unit in “Other costs per unit” to include it.',
    },
  ],
}

export default post
