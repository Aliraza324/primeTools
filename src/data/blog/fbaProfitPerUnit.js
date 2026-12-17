const post = {
  slug: 'how-to-calculate-amazon-fba-profit',
  title: 'How to calculate Amazon FBA profit per unit',
  date: '2026-12-17',
  excerpt:
    'A $29.99 product that costs $8 does not earn you $21.99. Here is where the money goes, line by line.',
  figure: { value: '$11.89', label: 'left from a $29.99 sale' },
  blocks: [
    {
      type: 'p',
      text: 'Say you buy a product for $8 and sell it on Amazon for $29.99. It looks like $21.99 of profit. In the example below, what you actually keep is **$11.89**. The rest goes on shipping and Amazon’s fees.',
    },
    { type: 'p', text: 'Working this out before you order stock takes about two minutes. You need seven numbers.' },
    { type: 'h2', text: 'The costs you pay for the product' },
    {
      type: 'ul',
      items: [
        '**Product cost:** what you pay the supplier for one unit.',
        '**Inbound shipping:** freight, customs duty and delivery to Amazon’s warehouse, divided by the number of units.',
        '**Other costs:** packaging, labels, inspection, or anything else you can put a per-unit figure on.',
      ],
    },
    { type: 'h2', text: 'The fees Amazon takes' },
    {
      type: 'ul',
      items: [
        '**Referral fee:** a percentage of the selling price. It is 15% in many categories, but some are higher or lower.',
        '**FBA fulfillment fee:** a charge per unit for picking, packing and delivery. It depends on size and shipping weight.',
        '**Storage fee:** based on the space your stock takes up and how long it stays. Rates are higher from October to December.',
      ],
    },
    {
      type: 'p',
      text: 'Amazon changes these rates, so take the current ones from [Amazon’s pricing page](https://sell.amazon.com/pricing) or your Seller Central account.',
    },
    { type: 'h2', text: 'A worked example' },
    {
      type: 'table',
      head: ['Line', 'Amount', 'Left over'],
      rows: [
        ['Selling price', '$29.99', '$29.99'],
        ['Product cost', '−$8.00', '$21.99'],
        ['Inbound shipping', '−$1.00', '$20.99'],
        ['Referral fee (15%)', '−$4.50', '$16.49'],
        ['FBA fulfillment fee', '−$4.50', '$11.99'],
        ['Storage', '−$0.10', '**$11.89**'],
      ],
    },
    { type: 'formula', text: 'Profit = selling price − product costs − Amazon fees' },
    {
      type: 'p',
      text: 'That is a 39.65% profit margin. Amazon’s fees come to $9.10, which is slightly more than the $9.00 spent on buying and shipping the product.',
    },
    { type: 'h2', text: 'What this example leaves out' },
    {
      type: 'p',
      text: 'The $11.89 is profit before advertising, returns and tax. Advertising is often the big one. If you spend $200 on ads and sell 50 units, that is $4 per unit, and the profit in this example drops to $7.89.',
    },
    {
      type: 'p',
      text: 'You can include an estimate for ads and returns in the “Other costs per unit” field of the [FBA profit calculator](/amazon-fba-profit-calculator). A rough figure is better than leaving it at zero.',
    },
  ],
}

export default post
