import { FaAws, FaFigma, FaFilm, FaGithub, FaNodeJs, FaReact, FaTheaterMasks } from 'react-icons/fa'
import {
  SiElementor,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiFramer,
  SiGooglesheets,
  SiGraphql,
  SiGreensock,
  SiMongodb,
  SiMui,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiPuppeteer,
  SiPython,
  SiRazorpay,
  SiRedis,
  SiResend,
  SiSqlite,
  SiStripe,
  SiTailwindcss,
  SiTelegram,
  SiThreedotjs,
  SiVercel,
  SiWhatsapp,
  SiWordpress,
} from 'react-icons/si'
import HomeDemos from '@/app/components/home/v2/HomeDemos'
import { Contact, Pic, Quote, Reviews, Steps } from '@/app/components/home/v2/sections'
import Demos from '@/app/components/inner/Demos'
import { Dots, Hero, Seg, Site } from '@/app/components/inner/parts'
import projects from '@/lib/portfolioData'

const MSG = 'Hi EaseBuilds, I saw your portfolio and want something similar'

// Type of business first, then how the project is shown. Keyed by slug so the
// order in lib/portfolioData can change.
const SHOW = {
  'best-cleaning-and-painting-melbourne': ['Foreign client', 't-best', { img: 'best' }],
  'modgill-travels-taxi-booking-patiala': ['Travel agency', 't-modgill', { img: 'modgill' }],
  'c3-career-consultants': ['Institution', 't-c3', { img: 'c3' }],
  'gb-international-school-nabha': ['School', 't-gbis', { img: 'gbis' }],
  'tape-india-ecommerce': ['Online store', 't-tape', { img: 'tape' }],
  'pariksha-exam-paper-platform': ['Students', 'pariksha-d', { img: 'pariksha', phone: false, h: 625 }],
  'easebot-lead-management': ['Sales team', 'ic-bot'],
}
const ITEMS = projects.map((p) => ({ ...p, type: SHOW[p.slug][0], pic: SHOW[p.slug][1], site: SHOW[p.slug][2] }))

// Grouped by the job it does. Everything added on 2026-12-27 is in a real project's package list.
const TECH = [
  [
    'Websites and apps',
    [
      ['Next.js', SiNextdotjs],
      ['React', FaReact],
      ['Tailwind CSS', SiTailwindcss],
      ['WordPress', SiWordpress],
      ['Elementor', SiElementor],
      ['Material UI', SiMui],
      ['Framer', SiFramer],
      ['Figma', FaFigma],
    ],
  ],
  [
    'Bots and automation',
    [
      ['Baileys for WhatsApp', SiWhatsapp],
      ['Telegram Bot API', SiTelegram],
      ['Google Sheets API', SiGooglesheets],
      ['Puppeteer', SiPuppeteer],
      ['Playwright', FaTheaterMasks],
      ['Python', SiPython],
      ['Node.js', FaNodeJs],
    ],
  ],
  [
    'Data and servers',
    [
      ['Express.js', SiExpress],
      ['FastAPI', SiFastapi],
      ['GraphQL', SiGraphql],
      ['MongoDB', SiMongodb],
      ['PostgreSQL', SiPostgresql],
      ['Prisma', SiPrisma],
      ['Redis', SiRedis],
      ['SQLite', SiSqlite],
      ['Firebase', SiFirebase],
    ],
  ],
  [
    'Payments and hosting',
    [
      ['Razorpay', SiRazorpay],
      ['Stripe', SiStripe],
      ['Resend email', SiResend],
      ['AWS S3', FaAws],
      ['Vercel', SiVercel],
      ['GitHub', FaGithub],
    ],
  ],
  [
    'Video and motion',
    [
      ['Remotion', FaFilm],
      ['GSAP', SiGreensock],
      ['Three.js', SiThreedotjs],
    ],
  ],
]

// EaseBot has no public site to show, so this is an example of its list.
function BotList() {
  return (
    <div className="pad" data-s="1" role="img" aria-label="Example EaseBot list with four enquiries">
      <Dots>Example list</Dots>
      <ul>
        {[
          ['Rahul', '98765 43210', 'Plans sent', 'Tomorrow'],
          ['Priya', '99887 76655', 'Booked', 'Friday'],
          ['Amit', '98140 11223', 'Follow up', 'Today'],
          ['Sneha', '97654 32109', 'Joined', 'Renews 4 May'],
        ].map(([n, num, st, due]) => (
          <li key={n}>
            <b>{n}</b>
            <span className="num">{num}</span>
            <span className="st">{st}</span>
            <small>{due}</small>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Project({ p, i }) {
  const parts = [
    ['About', p.description],
    ['Problem', p.challenge],
    ['What we built', p.solution],
    ['In short', p.metrics],
  ]
  const host = p.url && new URL(p.url).host.replace('www.', '')
  return (
    <div className="prj">
      <div className="ptx">
        <h3>{p.businessName}</h3>
        <p className="pl">
          {p.category} · {p.location}
        </p>
        <Seg label={`About ${p.businessName}`} options={parts.map((x) => x[0])} data-panels={`story${i}`} />
        <div className="stack story" id={`story${i}`}>
          {parts.map(([t, text], k) => (
            <p className={`pn${k ? '' : ' on'}`} key={t} inert={k > 0}>
              {text}
            </p>
          ))}
        </div>
        <p className="tch">{p.technologies.slice(0, 4).join(' · ')}</p>
        <p className="lnk">
          {host ? (
            <a className="b" href={p.url} target="_blank" rel="noopener noreferrer">
              Visit Site
            </a>
          ) : (
            <a className="b" href="/services/lead-management">
              See EaseBot
            </a>
          )}
          {p.caseStudy && (
            <a className="more" href={p.caseStudy}>
              Read the full case study
            </a>
          )}
        </p>
      </div>
      {p.site ? <Site {...p.site} url={host} name={p.businessName} /> : <BotList />}
    </div>
  )
}

export default function PortfolioPage() {
  return (
    <HomeDemos>
      <Demos page="work">
        <Hero
          title={
            <>
              Web Development <em>Portfolio</em> Patiala Punjab India
            </>
          }
          sub="15 projects shipped. 10 systems in production."
          text={
            <>
              Explore our collection of custom websites, e-commerce platforms, and digital solutions built for businesses in{' '}
              <b>Patiala</b>. Modern designs, fast performance, and measurable results.
            </>
          }
          cta="Message on WhatsApp"
          msg={MSG}
          more={['View Pricing', '/pricing']}
          note="4.9 Google rating"
        >
          <ul className="wall" aria-label="Pick a project">
            {ITEMS.map((p, i) => p.site && (
              <li key={p.id}>
                <a href="#work" data-i={i}>
                  <span>
                    <Pic name={p.pic} w={480} h={300} eager />
                  </span>
                  <b>{p.type}</b>
                </a>
              </li>
            ))}
          </ul>
        </Hero>

        <section className="tech">
          <div className="wrap">
            <h2>
              Technologies <em>We Master</em>
            </h2>
            <div className="chips onw" data-glide data-panels="tech" role="group" aria-label="Kind of work">
              {TECH.map(([group], i) => (
                <button type="button" key={group} aria-pressed={!i}>
                  {group}
                </button>
              ))}
            </div>
            <div className="stack" id="tech">
              {TECH.map(([group, list], i) => (
                <ul className={`pn${i ? '' : ' on'}`} key={group} inert={i > 0}>
                  {list.map(([name, I]) => (
                    <li key={name}>
                      <I aria-hidden="true" />
                      {name}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        <section className="projs scr" id="work">
          <div className="wrap">
            <div className="top">
              <h2>
                Featured <em>Projects</em>
              </h2>
              <p>Pick a type of business. Every website here is live, so scroll it or open it yourself.</p>
            </div>
            <div className="chips onw" data-glide data-panels="projects" role="group" aria-label="Type of business">
              {ITEMS.map((p, i) => (
                <button type="button" key={p.id} aria-pressed={!i}>
                  {p.type}
                </button>
              ))}
            </div>
            <div className="stack" id="projects">
              {ITEMS.map((p, i) => (
                <div className={`pn${i ? '' : ' on'}`} key={p.id} inert={i > 0}>
                  <Project p={p} i={i} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <Quote />
        <Reviews />
        <Steps
          title={
            <>
              Wondering how a build <em>actually runs?</em>
            </>
          }
          intro="Four steps, from the first conversation to a live site."
        />
        <Contact
          title={
            <>
              Ready to <em>Start Your Project?</em>
            </>
          }
          text="Let's build something together. Professional websites starting at ₹2,999."
          link={['View Pricing', '/pricing']}
        />
      </Demos>
    </HomeDemos>
  )
}
