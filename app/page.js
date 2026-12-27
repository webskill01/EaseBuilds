import { faqSchema } from '@/lib/seo'
import { faqs } from '@/lib/faqData'
import JsonLd from './components/JsonLd'
import HomeDemos from './components/home/v2/HomeDemos'
import { Bot, Contact, Faq, Google, Hero, Prices, Quote, Reviews, Software, Steps, Videos, Work } from './components/home/v2/sections'
import { map } from './components/home/v2/map'
import './components/home/v2/home.css'

// Blue and white sections alternate. Each one is sized to fit a single screen.
export default function Home() {
  return (
    <>
      <HomeDemos>
        <Hero />
        <Work />
        <Google map={map} />
        <Software />
        <Bot />
        <Steps />
        <Videos />
        <Prices />
        <Quote />
        <Reviews />
        <Faq faqs={faqs} />
        <Contact />
      </HomeDemos>
      <JsonLd id="homepage-faq-schema" data={faqSchema} />
    </>
  )
}
