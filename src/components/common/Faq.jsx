import { useState } from 'react'
import { motion } from 'motion/react'
import { collapse, fadeUp, inView } from '../../animations/animation'
import { AnimatedIcon, ChevronDownIcon } from '../../icons/icons'
import Heading from './Heading'

const FaqItem = ({ id, question, answer, isOpen, onToggle }) => (
  <div data-icon-parent className="border-b border-line">
    <h3>
      <button
        type="button"
        id={`${id}-button`}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-base font-semibold hover:text-brand sm:gap-6 sm:py-5 sm:text-lg"
      >
        {question}
        <span className={`shrink-0 text-brand transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <AnimatedIcon icon={ChevronDownIcon} size={24} />
        </span>
      </button>
    </h3>
    <motion.div
      {...collapse(isOpen)}
      id={`${id}-panel`}
      role="region"
      aria-labelledby={`${id}-button`}
      inert={!isOpen}
      className="overflow-hidden"
    >
      <p className="max-w-[62ch] pb-5 text-[15px] leading-relaxed text-muted sm:pb-6 sm:text-base">{answer}</p>
    </motion.div>
  </div>
)

const Faq = ({ title, items }) => {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="shell grid gap-5 py-10 sm:gap-8 sm:py-16 md:py-24 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
      <Heading title={title} />
      <motion.div {...inView} variants={fadeUp()} className="border-t border-line">
        {items.map((item, index) => (
          <FaqItem
            key={item.question}
            id={`faq-${index}`}
            {...item}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </motion.div>
    </section>
  )
}

export default Faq
