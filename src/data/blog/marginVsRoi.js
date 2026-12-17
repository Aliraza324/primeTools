const post = {
  slug: 'profit-margin-vs-roi-amazon-fba',
  title: 'Profit margin vs ROI: which one should FBA sellers use?',
  date: '2026-12-17',
  excerpt:
    'Two products with nearly the same margin can turn $1,000 of stock into very different profits.',
  figure: { value: '356%', label: 'return on stock, from a 44.5% margin' },
  blocks: [
    {
      type: 'p',
      text: 'Margin and ROI both describe profit, but they answer different questions. Margin tells you how much of each sale you keep. ROI tells you how hard your money is working.',
    },
    { type: 'formula', text: 'Margin = profit ÷ selling price' },
    { type: 'formula', text: 'ROI = profit ÷ cost' },
    { type: 'h2', text: 'Check which cost the ROI uses' },
    { type: 'p', text: 'This is where sellers get confused, because “cost” can mean two things:' },
    {
      type: 'ul',
      items: [
        '**Total cost** includes the product, shipping and Amazon’s fees. Our calculator uses this one.',
        '**Stock cost** is only what you pay to buy the product and ship it in. Many sellers use this one, because Amazon normally takes its selling fees out of your sales.',
      ],
    },
    {
      type: 'p',
      text: 'The same product gets a much higher ROI on stock cost than on total cost. Never compare an ROI from one tool with an ROI from another until you know which cost each one uses.',
    },
    { type: 'h2', text: 'Two products, side by side' },
    {
      type: 'table',
      head: ['Per unit', 'Product A', 'Product B'],
      rows: [
        ['Selling price', '$20.00', '$60.00'],
        ['Product and shipping', '$2.50', '$17.00'],
        ['Amazon fees', '$8.60', '$15.30'],
        ['Profit', '$8.90', '$27.70'],
        ['Profit margin', '44.50%', '46.17%'],
        ['ROI on total cost', '80.18%', '85.76%'],
        ['ROI on stock cost', '**356%**', '**163%**'],
      ],
    },
    {
      type: 'p',
      text: 'Product B wins on profit, margin and ROI on total cost. But look at what $1,000 of stock does. It buys 400 units of Product A, which earn **$3,560** once they sell. The same money buys 58 units of Product B, which earn **$1,606.60**.',
    },
    { type: 'h2', text: 'So which should you use?' },
    {
      type: 'ul',
      items: [
        '**Use margin** to see how much room you have for ads, discounts and fee increases.',
        '**Use ROI on stock cost** to choose between products when your budget is limited.',
        '**Check how fast it sells** before you decide. Product A only wins if you can really sell 400 units. If that takes a year, Product B may be the better choice.',
      ],
    },
    {
      type: 'p',
      text: 'Put your own two products through the [FBA profit calculator](/amazon-fba-profit-calculator) to get profit, margin and ROI on total cost. For ROI on stock cost, divide the profit by your product and shipping cost.',
    },
  ],
}

export default post
