import HomeDemos from '@/app/components/home/v2/HomeDemos'
import { Faq, Icon } from '@/app/components/home/v2/sections'
import Demos from '@/app/components/inner/Demos'
import { Hero } from '@/app/components/inner/parts'
import { waLink } from '@/lib/wa'
import ContactForm from './ContactForm'
import { CONTACT_FAQS } from './data'

const MAP = 'https://maps.google.com/?q=8CQQ%2BQXF+Balbir+Colony+Patiala+Punjab+147002'

const WAYS = [
  [
    'WhatsApp',
    'Chat Instantly',
    'Mon-Sat, 9am-6pm',
    waLink('Hi EaseBuilds, I would like to talk about a project.'),
    <Icon key="i" d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />,
  ],
  [
    'Call Us',
    'Tap to Call',
    'Mon-Sat, 9am-6pm',
    'tel:+916283380110',
    <Icon key="i" d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z" />,
  ],
  [
    'Email',
    'Email Us',
    'Response in 2 hours',
    'mailto:nitin@easebuilds.in',
    <Icon key="i" d="M3 6h18v12H3zM3 7l9 7 9-7" />,
  ],
  [
    'Visit Office',
    'Get Directions',
    'Free consultation',
    MAP,
    <Icon key="i" d="M12 21s7-6.5 7-11.5a7 7 0 0 0-14 0C5 14.5 12 21 12 21z">
      <circle cx="12" cy="9.5" r="2.5" />
    </Icon>,
  ],
]

export default function ContactPage() {
  return (
    <HomeDemos>
      <Demos page="contact">
        <Hero
          title={
            <>
              Contact Web Developer <em>in Patiala Punjab</em>
            </>
          }
          sub="We respond within 2 hours, Monday to Saturday."
          text="Get in touch with EaseBuilds for website development, SEO services, and digital solutions. Fill in the form, or message us and get an answer from the person who builds it."
          cta="WhatsApp Us"
          msg="Hi EaseBuilds, I would like to talk about a project."
          more={['Call Us', 'tel:+916283380110']}
        >
          <ContactForm />
        </Hero>

        <section className="reach scr">
          <div className="wrap">
            <div className="top">
              <h2>
                Multiple Ways <em>to Reach Us</em>
              </h2>
              <p className="now" id="now" data-o="">
                <i />
                <span>Open Monday to Saturday, 9am to 6pm</span>
              </p>
            </div>
            <div className="rch">
              <ul>
                {WAYS.map(([title, value, when, href, icon]) => (
                  <li key={title}>
                    <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
                      <i>{icon}</i>
                      <span>
                        <b>{title}</b>
                        {value}
                        <small>{when}</small>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mapb">
                <div className="mpv" id="mpv">
                  <svg viewBox="0 0 600 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                    <path d="M-10 90 610 40M-10 230 610 180M120-10 160 330M330-10 370 330M500-10 540 330M-10 160 250 330" />
                    <path className="wide" d="M-10 285 610 110" />
                    <circle cx="352" cy="183" r="34" />
                    <circle cx="352" cy="183" r="12" />
                  </svg>
                  <button type="button" className="b" id="mpb">
                    Show the map
                  </button>
                </div>
                <div className="adr">
                  <p>
                    <b>Address</b>
                    Balbir Colony, Near Balson Palace, Opp. Urban Estate Phase-1, Patiala, Punjab 147002, India
                  </p>
                  <p>
                    <b>Business Hours</b>
                    Monday - Saturday: 9:00 AM - 6:00 PM. Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Faq
          faqs={CONTACT_FAQS}
          title={
            <>
              Frequently <em>Asked Questions</em>
            </>
          }
          intro="Common questions about contacting us"
        />
      </Demos>
    </HomeDemos>
  )
}
