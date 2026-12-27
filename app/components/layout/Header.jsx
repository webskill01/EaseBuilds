'use client'

// Floating glass header. No animation library: this file ships on every page.

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { FaBars, FaChevronDown, FaPhoneAlt, FaTimes } from 'react-icons/fa'
import { waLink } from '@/lib/wa'

const SERVICES = [
  ['Website design', '/services/custom-website-design', 'Business sites, landing pages and stores'],
  ['SEO', '/services/seo-services', 'Get found on Google and Maps'],
  ['Automation and bots', '/services/business-automation', 'WhatsApp bots and work that runs itself'],
  ['Lead management', '/services/lead-management', 'EaseBot, for enquiries and follow-ups'],
]
const LINKS = [
  ['Work', '/portfolio'],
  ['Pricing', '/pricing'],
  ['Blog', '/blog'],
  ['About', '/about'],
  ['Contact', '/contact'],
]
const HELLO = waLink('Hi EaseBuilds, I would like to talk about a project.')

const item = (on) =>
  `inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 font-medium transition-colors ${
    on ? 'bg-blue-600 text-white' : 'text-gray-900 hover:bg-blue-600/10'
  }`

export default function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(false)
  const dropRef = useRef(null)
  const isOn = (href) => (href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`))
  const servicesOn = path.startsWith('/services')

  useEffect(() => {
    setOpen(false)
    setDrop(false)
  }, [path])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setDrop(false)
      }
    }
    const onDown = (e) => {
      if (!dropRef.current?.contains(e.target)) setDrop(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-3 z-50 mx-auto w-[calc(100%-24px)] max-w-[1252px]">
      <div className="site-glass flex items-center gap-1 rounded-2xl py-[7px] pl-3.5 pr-2">
        <Link href="/" className="mr-auto flex min-h-[44px] items-center gap-2.5 text-xl font-semibold text-gray-900">
          <Image src="/images/logo-mark.webp" alt="" width={36} height={36} priority />
          EaseBuilds
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          <Link href="/" className={item(isOn('/'))} aria-current={isOn('/') ? 'page' : undefined}>
            Home
          </Link>
          <div ref={dropRef} className="relative">
            <button type="button" className={item(servicesOn)} aria-expanded={drop} aria-controls="services-menu" onClick={() => setDrop(!drop)}>
              Services
              <FaChevronDown className={`text-xs transition-transform ${drop ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            {drop && (
              <div id="services-menu" className="menu-in absolute left-0 top-full mt-3 w-80 rounded-2xl border border-gray-200 bg-white p-2 shadow-2xl">
                {SERVICES.map(([name, href, text]) => (
                  <Link key={href} href={href} aria-current={isOn(href) ? 'page' : undefined} className={`block rounded-xl px-4 py-2.5 leading-snug ${isOn(href) ? 'bg-blue-600 text-white' : 'text-gray-900 hover:bg-blue-50'}`}>
                    <span className="block font-semibold">{name}</span>
                    <span className={`text-base ${isOn(href) ? 'text-blue-100' : 'text-gray-600'}`}>{text}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          {LINKS.map(([name, href]) => (
            <Link key={href} href={href} className={item(isOn(href))} aria-current={isOn(href) ? 'page' : undefined}>
              {name}
            </Link>
          ))}
        </nav>

        <a href="tel:+916283380110" aria-label="Call EaseBuilds" className="ml-2 hidden h-11 w-11 items-center justify-center rounded-xl text-blue-700 hover:bg-blue-600/10 sm:flex">
          <FaPhoneAlt aria-hidden="true" />
        </a>
        <a href={HELLO} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center rounded-xl bg-gray-900 px-4 font-semibold text-white transition-colors hover:bg-blue-700">
          WhatsApp
        </a>
        <button type="button" className="flex h-11 w-11 items-center justify-center rounded-xl text-xl text-gray-900 lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="menu-in mt-2 max-h-[calc(100svh-96px)] overflow-y-auto rounded-2xl border border-gray-200 bg-white p-2 shadow-2xl lg:hidden">
          {[['Home', '/'], ...SERVICES, ...LINKS].map(([name, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={isOn(href) ? 'page' : undefined} className={`flex min-h-[48px] items-center rounded-xl px-4 text-lg font-medium ${isOn(href) ? 'bg-blue-600 text-white' : 'text-gray-900'}`}>
              {name}
            </Link>
          ))}
          <a href="tel:+916283380110" className="mt-2 flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-blue-50 font-semibold text-blue-700">
            <FaPhoneAlt aria-hidden="true" /> Call us
          </a>
        </nav>
      )}
    </header>
  )
}
