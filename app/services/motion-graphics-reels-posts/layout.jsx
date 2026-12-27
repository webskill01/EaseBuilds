import JsonLd from '../../components/JsonLd'
import { FAQS, REELS, SLUG } from './data'

// Researched 2026-12-27 (Google suggestions, gl=in): people search these by price
// ("reels editing price in india", "motion graphics video price in india", "social
// media post design price in india") and "video editor patiala". So the prices lead.
const URL = `https://easebuilds.in/services/${SLUG}`
const TITLE = 'Motion Graphics, Reel Editing & Post Design in Patiala'
const DESCRIPTION =
  'Motion graphics videos from ₹2,999, reel editing from ₹399 and social media posts from ₹999 a month. See real samples and try a poster with your shop name.'

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    siteName: 'EaseBuilds',
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    locale: 'en_IN',
    url: URL,
    images: [{ url: 'https://easebuilds.in/opengraph-image.png', width: 1200, height: 630, alt: 'EaseBuilds' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  alternates: { canonical: URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
}

const offer = (name, minPrice, url = URL) => ({
  '@type': 'Offer',
  url,
  itemOffered: { '@type': 'Service', name },
  priceCurrency: 'INR',
  priceSpecification: { '@type': 'PriceSpecification', minPrice, priceCurrency: 'INR' },
})

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Motion graphics, reel editing and post design',
  description: DESCRIPTION,
  url: URL,
  provider: { '@type': 'Organization', name: 'EaseBuilds', url: 'https://easebuilds.in' },
  areaServed: [
    { '@type': 'City', name: 'Patiala' },
    { '@type': 'Country', name: 'India' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Videos and posts',
    itemListElement: [
      offer('Motion graphics video', 2999),
      offer('Reel editing', 399, REELS),
      offer('Social media posts and posters, per month', 999),
    ],
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
}

export default function VideosLayout({ children }) {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      {children}
    </>
  )
}
