import RichText from './RichText'

const Table = ({ head, rows }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-left text-[15px] sm:text-base">
      <thead>
        <tr className="border-b-2 border-ink">
          {head.map((cell) => <th key={cell} scope="col" className="py-3 pr-4 last:pr-0 sm:pr-6 font-semibold">{cell}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[0]} className="border-b border-line align-top">
            {row.map((cell, index) => <td key={index} className="py-3 pr-4 last:pr-0 sm:pr-6"><RichText text={cell} /></td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

const Block = ({ type, text, items, head, rows }) => {
  if (type === 'h2') return <h2 className="pt-4 text-xl font-bold sm:pt-6 sm:text-2xl tracking-tight text-ink">{text}</h2>
  if (type === 'table') return <Table head={head} rows={rows} />
  if (type === 'formula') {
    return <p className="rounded-lg bg-navy px-4 py-3 text-base sm:px-5 sm:py-4 sm:text-lg font-semibold text-white">{text}</p>
  }
  if (type === 'ul') {
    return (
      <ul className="list-disc space-y-2 pl-5 marker:text-brand">
        {items.map((item) => <li key={item}><RichText text={item} /></li>)}
      </ul>
    )
  }
  return <p><RichText text={text} /></p>
}

// Renders the text blocks used by the legal pages and blog posts.
const ContentBlocks = ({ blocks }) => (
  <div className="max-w-[44rem] space-y-4 leading-relaxed sm:space-y-5 text-ink/85">
    {blocks.map((block, index) => <Block key={index} {...block} />)}
  </div>
)

export default ContentBlocks
