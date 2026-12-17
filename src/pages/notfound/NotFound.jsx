import Seo from '../../components/common/Seo'
import NotFoundMessage from '../../components/notfound/NotFoundMessage'

const NotFound = () => (
  <>
    <Seo title="Page not found" description="This page does not exist on PrimeToolPro." />
    <meta name="robots" content="noindex" />
    <NotFoundMessage />
  </>
)

export default NotFound
