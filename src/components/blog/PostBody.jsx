import Button from '../common/Button'
import ContentBlocks from '../common/ContentBlocks'

const PostBody = ({ blocks }) => (
  <article className="shell grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_20rem] lg:gap-16">
    <div className="min-w-0 text-[17px]">
      <ContentBlocks blocks={blocks} />
    </div>
    <aside className="self-start rounded-2xl bg-navy p-7 text-white lg:sticky lg:top-28">
      <h2 className="text-2xl font-bold tracking-tight">Try it with your own product</h2>
      <p className="mt-3 leading-relaxed text-white/80">
        Enter your costs and see profit, margin, ROI and break-even price. Free, no signup.
      </p>
      <Button to="/amazon-fba-profit-calculator" className="mt-6 w-full">Open calculator</Button>
    </aside>
  </article>
)

export default PostBody
