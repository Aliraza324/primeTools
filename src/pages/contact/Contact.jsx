import PageHero from '../../components/common/PageHero'
import Seo from '../../components/common/Seo'
import ContactSection from '../../components/contact/ContactSection'

const Contact = () => (
  <>
    <Seo
      title="Contact Us"
      description="Contact the PrimeToolPro team for support, feedback or tool suggestions. We reply within 24–48 hours."
    />
    <PageHero title="Contact us">
      Get in touch with the PrimeToolPro team for support, feedback or suggestions. We reply within
      24–48 hours.
    </PageHero>
    <ContactSection />
  </>
)

export default Contact
