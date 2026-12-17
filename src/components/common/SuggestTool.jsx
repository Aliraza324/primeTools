import { AnimatedIcon, MessageCircleIcon } from '../../icons/icons'
import Button from './Button'
import Heading from './Heading'
import Pixels from './Pixels'

const SuggestTool = () => (
  <section className="relative overflow-hidden bg-brand text-white">
    <Pixels className="right-[4%] -bottom-4 hidden text-sky lg:block" />
    <div className="shell relative py-10 sm:py-16 md:py-20">
      <Heading title="Which tool should we build next?">
        Tell us what would save you time. We reply within 24–48 hours.
      </Heading>
      <Button to="/contact-us" variant="white" className="mt-6 w-full sm:mt-8 sm:w-auto">
        <AnimatedIcon icon={MessageCircleIcon} size={20} />
        Suggest a tool
      </Button>
    </div>
  </section>
)

export default SuggestTool
