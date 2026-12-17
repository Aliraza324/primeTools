import Button from '../common/Button'
import Heading from '../common/Heading'

const NotFoundMessage = () => (
  <section className="shell py-12 sm:py-20 md:py-28">
    <p className="text-7xl sm:text-8xl font-bold tracking-tight text-brand md:text-9xl">404</p>
    <Heading as="h1" title="We can’t find that page" className="mt-4">
      The link may be old or mistyped. The tools page lists everything that is available.
    </Heading>
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <Button to="/tools">See all tools</Button>
      <Button to="/" variant="outline">Go to home</Button>
    </div>
  </section>
)

export default NotFoundMessage
