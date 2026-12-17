import { SUPPORT_EMAIL } from '../../data/nav'
import Heading from '../common/Heading'
import ContactForm from './ContactForm'

const DETAILS = [
  ['Support and tool suggestions', SUPPORT_EMAIL],
  ['Privacy and cookies', 'privacy@primetoolpro.com'],
  ['Legal', 'legal@primetoolpro.com'],
]

const ContactSection = () => (
  <section className="shell grid gap-10 py-8 sm:gap-14 sm:py-14 md:py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
    <div>
      <Heading title="Send us a message" className="mb-5 sm:mb-8" />
      <ContactForm />
    </div>
    <aside>
      <h2 className="text-xl font-bold sm:text-2xl tracking-tight">Or email us directly</h2>
      <dl className="mt-4 border-t sm:mt-5 border-line">
        {DETAILS.map(([label, email]) => (
          <div key={email} className="border-b border-line py-3 sm:py-4">
            <dt className="text-muted">{label}</dt>
            <dd className="mt-0.5">
              <a href={`mailto:${email}`} className="font-semibold text-brand sm:text-lg underline-offset-4 [overflow-wrap:anywhere] hover:underline">
                {email}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  </section>
)

export default ContactSection
