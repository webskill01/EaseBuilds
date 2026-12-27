// Its own route so visitors here never download the shared template's code.
// Titles, canonical and schema still come from the one place all services use.
import ServiceLayout, { generateMetadata as meta } from '../[slug]/layout'

const params = Promise.resolve({ slug: 'custom-website-design' })

export const generateMetadata = () => meta({ params })

export default function Layout({ children }) {
  return <ServiceLayout params={params}>{children}</ServiceLayout>
}
