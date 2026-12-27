import { Fragment } from 'react'
import { Anek_Latin } from 'next/font/google'
import './globals.css'
import { generateMetadata as genMeta } from '@/lib/seo'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Breadcrumb from './components/ui/Breadcrumb'
import {
  organizationSchema,
  localBusinessSchema,
  websiteSchema,
} from '@/lib/seo'
import Script from 'next/script'
import JsonLd from './components/JsonLd'

const anek = Anek_Latin({
  // latin-ext carries the rupee sign
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-anek',
})

// Generate metadata from seo.js configuration
export const metadata = genMeta({})

// Export viewport separately (Next.js 15 requirement)
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({ children }) {
  const GTM_ID = 'GTM-NWRSKZBL'
  const GA_ID = 'G-LHQTTB0B0Q'

  return (
    <html lang="en" className={anek.variable}>
      <head>
        {/* ponytail: no font preconnects — next/font self-hosts Anek, so
            fonts.googleapis.com and fonts.gstatic.com are never contacted. */}
        {/* Favicon and App Icons */}
        <link rel="icon" href="/favicon.png" />
        <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        
        {/* Theme Color */}
        <meta name="theme-color" content="#2a63f0" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      
      <body className="antialiased min-h-screen bg-white text-gray-900">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        {/* Skip to main content for accessibility */}
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-blue-600 focus:text-white focus:rounded-md focus:m-2"
        >
          Skip to main content
        </a>
        
        {/* Header Navigation */}
        <Header />
        
        {/* Breadcrumb - Below Header, Above Main Content */}
        <Breadcrumb />
        
        {/* Main Content */}
        {/* The keyed Fragment is load-bearing. If the page's code arrives late, React
            replays the parent of {children}; when that parent is a real element it
            is claimed twice and reports a false hydration mismatch (#418). */}
        <main id="main-content">
          <Fragment key="page">{children}</Fragment>
        </main>

        {/* Footer - ONLY IN LAYOUT */}
        <Footer />

        {/* Structured Data for SEO */}
        <JsonLd id="organization-schema" data={organizationSchema} />
        <JsonLd id="local-business-schema" data={localBusinessSchema} />
        <JsonLd id="website-schema" data={websiteSchema} />

        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `,
          }}
        />

        {/* Google Analytics 4 */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        />
        
        <Script
          id="ga-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
              // One listener covers every contact link. Sends the page and link
              // type only - never the href, which can hold a visitor's answers.
              document.addEventListener('click', function(e){
                var a = e.target.closest && e.target.closest('a[href]');
                if (!a) return;
                var h = a.getAttribute('href');
                var n = h.indexOf('https://wa.me/') === 0 ? 'whatsapp_click'
                  : h.indexOf('tel:') === 0 ? 'call_click'
                  : h.indexOf('mailto:') === 0 ? 'email_click' : null;
                if (n) gtag('event', n, { page_path: location.pathname });
              }, true);
            `,
          }}
        />
      </body>
    </html>
  )
}
