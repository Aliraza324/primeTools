import { useState } from 'react'
import { motion } from 'motion/react'
import { fadeUp, onLoad } from '../../animations/animation'
import { AnimatedIcon, RotateCcwIcon } from '../../icons/icons'
import { calculate, DEFAULTS, FIELD_GROUPS, validate } from '../../utils/fba'
import Heading from '../common/Heading'
import FbaField from './FbaField'
import FbaResults from './FbaResults'

// headingAs="h1" when the calculator is the page itself, "h2" inside another page.
const FbaCalculator = ({ headingAs = 'h2' }) => {
  const [values, setValues] = useState(DEFAULTS)
  const errors = validate(values)
  const isValid = Object.keys(errors).length === 0

  const change = (name, value) => setValues((current) => ({ ...current, [name]: value }))

  return (
    <section id="calculator" className="bg-navy py-16 text-white md:py-24">
      <div className="shell">
        <Heading as={headingAs} title="Amazon FBA Profit Calculator">
          Estimate your Amazon US product costs, fees, net profit, profit margin and return on
          investment. Results update as you type.
        </Heading>

        <motion.div
          {...onLoad}
          variants={fadeUp()}
          className="mt-10 grid items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16"
        >
          <form
            onSubmit={(event) => event.preventDefault()}
            className="rounded-2xl bg-white p-5 text-ink sm:p-8"
          >
            {FIELD_GROUPS.map(({ title, fields }) => (
              <fieldset key={title} className="mb-8">
                <legend className="text-xl font-bold">{title}</legend>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  {fields.map((field) => (
                    <FbaField
                      key={field.name}
                      {...field}
                      value={values[field.name]}
                      error={errors[field.name]}
                      onChange={change}
                    />
                  ))}
                </div>
              </fieldset>
            ))}
            <button
              type="button"
              data-icon-parent
              onClick={() => setValues(DEFAULTS)}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-brand hover:text-brand-dark"
            >
              <AnimatedIcon icon={RotateCcwIcon} size={20} />
              Reset to example
            </button>
          </form>

          <FbaResults result={isValid ? calculate(values) : null} />
        </motion.div>
      </div>
    </section>
  )
}

export default FbaCalculator
