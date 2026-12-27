import { ServiceSchema, serviceMetadata } from '../serviceLayout'

export const metadata = serviceMetadata('seo-services')

export default function Layout({ children }) {
  return <ServiceSchema slug="seo-services">{children}</ServiceSchema>
}
