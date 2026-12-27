import { ServiceSchema, serviceMetadata } from '../serviceLayout'

export const metadata = serviceMetadata('custom-website-design')

export default function Layout({ children }) {
  return <ServiceSchema slug="custom-website-design">{children}</ServiceSchema>
}
