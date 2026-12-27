import { siteConfig } from '@/lib/seo'
import JsonLd from '../components/JsonLd'
// Contact Page Layout - SEO Optimized
// Metadata and Schema Markup for Contact Page


// SEO Metadata - Optimized lengths
export const metadata = {
  title: 'Contact Us - Web Developer Patiala Punjab | EaseBuilds', // 57 chars
  description: 'Talk to the developer who would build your site. WhatsApp or call +91 6283380110, or send the form. Based in Patiala, Punjab.',
  openGraph: {
    // Next replaces openGraph across segments, it does not deep-merge, so a
    // child that sets a partial object drops the root layout's og:site_name
    // and the SERP card shows the bare domain instead of the brand.
    siteName: 'EaseBuilds',
    title: 'Contact Web Developer in Patiala Punjab India',
    description: 'Get in touch with EaseBuilds for website development. Call, WhatsApp, or visit our Patiala office.',
    type: 'website',
    locale: 'en_IN',
    url: 'https://easebuilds.in/contact',
    images: [
      {
        url: 'https://easebuilds.in/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Contact EaseBuilds - Web Developer Patiala',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Web Developer Patiala',
    description: 'Free consultation. Call +91 6283380110 or visit our Patiala office.',
  },
  alternates: {
    canonical: 'https://easebuilds.in/contact',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function ContactLayout({ children }) {
  // Organization Contact Point Schema
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact EaseBuilds',
    description: 'Contact information for EaseBuilds web development services in Patiala Punjab India',
    url: 'https://easebuilds.in/contact',
    mainEntity: {
      '@type': 'Organization',
      name: 'EaseBuilds',
      url: 'https://easebuilds.in',
      logo: 'https://easebuilds.in/images/logo.png',
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+91-6283380110',
          contactType: 'Customer Service',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi', 'Punjabi'],
          contactOption: 'TollFree',
          availableChannel: [
            {
              '@type': 'ServiceChannel',
              name: 'WhatsApp',
              url: 'https://wa.me/916283380110'
            }
          ]
        },
        {
          '@type': 'ContactPoint',
          telephone: '+91-6283380110',
          contactType: 'Sales',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi', 'Punjabi']
        },
        {
          '@type': 'ContactPoint',
          telephone: '+91-6283380110',
          contactType: 'Technical Support',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi', 'Punjabi']
        }
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Balbir Colony, Near Balson Palace, Opp. Urban Estate',
        addressLocality: 'Patiala',
        addressRegion: 'Punjab',
        postalCode: '147001',
        addressCountry: 'IN'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 30.3394,
        longitude: 76.4400
      },
      email: siteConfig.contact.email,
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:00',
          closes: '18:00'
        }
      ]
    }
  }
const contactFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How quickly will you respond to my inquiry?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We respond to all inquiries within 2 hours during business hours (Mon-Sat 9AM-6PM). For urgent matters, call or WhatsApp us directly for immediate assistance.'
        }
      },
      {
        '@type': 'Question',
        name: 'Do you offer free consultations?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! We offer free 30-minute consultations for all new projects. You can visit our office in Patiala or schedule a video call at your convenience.'
        }
      },
      {
        '@type': 'Question',
        name: 'What information should I include in my message?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Please include: 1) Type of website you need, 2) Your budget range, 3) Timeline expectations, 4) Any specific features you want. The more details, the better we can help!'
        }
      },
      {
        '@type': 'Question',
        name: 'Can I visit your office without an appointment?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, walk-ins are welcome during business hours! However, we recommend calling ahead to ensure someone is available to give you full attention.'
        }
      },
      {
        '@type': 'Question',
        name: 'Do you work on weekends?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Hours are Monday to Saturday, 9am to 6pm. WhatsApp is the fastest way to reach me, and messages sent outside those hours get answered the next working morning.'
        }
      }
    ]
  }

  // ponytail: no BreadcrumbList here. app/components/ui/Breadcrumb.jsx is in
  // the root layout and already emits one for every path, from the same data
  // that renders the visible trail. Two copies with one DOM id is worse than
  // none - Google picks one and you cannot tell which.
  return (
    <>
      {/* Contact Schema */}
      <JsonLd id="contact-schema" data={contactSchema} />
      {/* FAQ Schema */}
       <JsonLd id="contact-faq-schema" data={contactFaqSchema} />

      {/*  Breadcrumb Schema */}
      {children}
    </>
  )
}
