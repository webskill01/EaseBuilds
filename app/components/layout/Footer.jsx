'use client'

// Client on purpose: as a server component its Link/Image references can arrive
// mid-hydration and trip React 19's false hydration mismatch (#418).

import Link from 'next/link'
import Image from 'next/image'
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { waLink } from '@/lib/wa'

const COLUMNS = [
  ['Services', [
    ['Website design', '/services/custom-website-design'],
    ['SEO services', '/services/seo-services'],
    ['Business automation', '/services/business-automation'],
    ['Lead management (EaseBot)', '/services/lead-management'],
  ]],
  ['Studio', [
    ['Our work', '/portfolio'],
    ['Pricing', '/pricing'],
    ['About', '/about'],
    ['Blog', '/blog'],
    ['Contact', '/contact'],
  ]],
]
const SOCIAL = [
  ['Facebook', 'https://www.facebook.com/profile.php?id=100014537138957', FaFacebook],
  ['X', 'https://x.com/NitinKumar22655', FaXTwitter],
  ['LinkedIn', 'https://www.linkedin.com/in/nitin-kumar-1110mn/', FaLinkedin],
  ['Instagram', 'https://www.instagram.com/nitin.kumar.01', FaInstagram],
]
const link = 'inline-flex min-h-[40px] items-center text-blue-50 underline-offset-4 hover:text-white hover:underline'

export default function Footer() {
  return (
    <footer className="bg-[#0d36a8] text-lg text-blue-50">
      <div className="mx-auto w-[calc(100%-40px)] max-w-[1220px] py-12 sm:py-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 text-2xl font-semibold text-white">
              <Image src="/images/logo-mark.webp" alt="" width={44} height={44} />
              EaseBuilds
            </Link>
            <p className="mt-3 max-w-xs">Websites, bots, software and videos for local businesses, from Patiala.</p>
            <ul className="mt-4 flex gap-1">
              {SOCIAL.map(([name, href, Icon]) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className="flex h-11 w-11 items-center justify-center rounded-xl text-xl text-white hover:bg-white/15">
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {COLUMNS.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <p className="mb-1.5 font-semibold text-white">{title}</p>
              <ul>
                {links.map(([name, href]) => (
                  <li key={href}>
                    <Link href={href} className={link}>{name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 lg:col-span-1">
            <p className="mb-1.5 font-semibold text-white">Talk to us</p>
            <ul>
              <li><a className={link} href={waLink('Hi EaseBuilds, I would like to talk about a project.')} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a className={link} href="tel:+916283380110">Call Nitin</a></li>
              <li><a className={link} href="mailto:easebuilds.in@gmail.com">easebuilds.in@gmail.com</a></li>
            </ul>
            <address className="mt-2 not-italic leading-snug">
              Balbir Colony, Near Balson Palace, Opp. Urban Estate, Patiala, Punjab 147001
            </address>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t border-white/25 pt-4">
          <p>© {new Date().getFullYear()} EaseBuilds</p>
          <p className="flex gap-6">
            <Link href="/privacy" className={link}>Privacy</Link>
            <Link href="/terms" className={link}>Terms</Link>
            <Link href="/sitemap.xml" className={link}>Sitemap</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
