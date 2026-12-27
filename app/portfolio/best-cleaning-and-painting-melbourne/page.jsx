import HomeDemos from '@/app/components/home/v2/HomeDemos'
import Demos from '@/app/components/inner/Demos'
import { Glass, Hero, Process, Reasons, Seg, Site, Tick, Wa } from '@/app/components/inner/parts'
import JsonLd from '../../components/JsonLd'

// Australia-facing case study, 2026-09-30. A deliberate one-page test: Google
// Trends shows "web developer india" interest highest in Australia (SEO.md,
// Round 8). The WhatsApp prefill below tags enquiries that came from this page,
// which is how the test gets measured. Every claim is from the bestcd-web repo,
// a PageSpeed run, or the client's own Search Console export (29 Jun - 27 Sep
// 2026, gsc_reports/bestcd, kept local) - the client approved publishing those
// on 2026-09-30. The quote is the wording the client approved ("I have no
// issues, you can put this on the website") - do not edit it. No AUD price.
// Never add a figure that is not in those sources.

const URL = 'https://easebuilds.in/portfolio/best-cleaning-and-painting-melbourne'
const TITLE = 'Web Developer in India for a Melbourne Business | EaseBuilds'
const DESCRIPTION =
  'How a Melbourne cleaning and painting company had its website built from India: the brief, working across time zones, and the measured PageSpeed results.'
const WHATSAPP = "Hi EaseBuilds, I'm in Australia and read the Melbourne case study."

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    siteName: 'EaseBuilds',
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'en_AU',
    url: URL,
    images: [{ url: 'https://easebuilds.in/images/bestcleaning.webp', alt: 'Best Cleaning & Painting website' }],
  },
  alternates: { canonical: URL },
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'A Melbourne cleaning and painting website, built from India',
  description: DESCRIPTION,
  datePublished: '2026-09-30',
  dateModified: '2026-09-30',
  image: 'https://easebuilds.in/images/bestcleaning.webp',
  url: URL,
  author: { '@type': 'Person', name: 'Nitin', url: 'https://easebuilds.in/about' },
  publisher: { '@type': 'Organization', name: 'EaseBuilds', url: 'https://easebuilds.in' },
  about: { '@type': 'WebSite', name: 'Best Cleaning & Painting Services', url: 'https://bestcleaningandpainting.services' },
}

const timeline = [
  ['Sample', 'Sample homepage first', 'Before any full build, the homepage went over as a sample. The client saw real work before committing to the rest.'],
  ['Feedback', 'Redesign on feedback', 'The first version felt plain to them and the colours weak. The homepage was reworked with more interaction and a stronger palette the same day.'],
  ['Their way', 'Their preferences, not ours', 'The code was converted from TypeScript to JavaScript because the client asked. "Professional" came out of the branding for "Best", at their direction.'],
  ['Rebrand', 'Rebrand mid-project', 'When a new logo arrived, the whole site moved from navy and blue to black and gold to match it.'],
]

const built = [
  ['ic-web', '11 services, one page each in the flow', 'House, end of lease and commercial cleaning, interior and exterior painting, pressure washing, steam carpet cleaning and more.'],
  ['step-chat', 'Quote requests straight to WhatsApp', 'No backend and no inbox to check. The quote form builds a WhatsApp message, so the enquiry lands on the owner\'s phone with the service already filled in.'],
  ['ic-gear', 'Photos the client can swap themselves', 'Every image has a fixed filename. Dropping a real job photo in under that name replaces the placeholder, no developer needed.'],
  ['ic-play', 'Before-and-after gallery', 'Six before/after pairs, with the first four on the homepage.'],
  ['ic-search', 'Local search basics', 'Per-page titles and descriptions, LocalBusiness structured data, sitemap and robots, and Vercel Analytics for real traffic numbers.'],
]

// Client's Search Console, first three months live (29 Jun - 27 Sep 2026)
const searchResults = [
  ['541', 'Appearances in Google search'],
  ['92%', 'Of them in Australia'],
  ['3.6', 'Average position'],
  ['Top 2', 'For "mattress cleaning melbourne"'],
]

const rankings = [
  ['mattress cleaning near me', '1.0'],
  ['mattress cleaning melbourne', '1.4'],
  ['site cleaning services beveridge', '1.7'],
]

const scores = [
  ['91', 'Performance'],
  ['100', 'SEO'],
  ['88', 'Accessibility'],
  ['0', 'Layout shift (CLS)'],
]

const working = [
  [
    'Everything in writing',
    'briefs, feedback and approvals ran over WhatsApp and email, so every decision can be pointed back to.',
  ],
  [
    'You see work early',
    'a sample homepage came before the full build, so the client judged real work, not a mock-up.',
  ],
  [
    'You talk to the person building it',
    'EaseBuilds is one developer, not an account manager passing notes to a team.',
  ],
]

function Results() {
  return (
    <section className="rslt blue scr">
      <div className="wrap two">
        <div className="head">
          <h2>
            First three months <em>in Google</em>
          </h2>
          <p>
            From the client&apos;s own Google Search Console, 29 June to 27 September 2026 - the site&apos;s first three
            months live.
          </p>
          <ul className="nums">
            {searchResults.map(([value, label]) => (
              <li key={label}>
                <b>{value}</b>
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="vis">
          <div className="chips onb" data-glide data-panels="ranks" role="group" aria-label="Search">
            {rankings.map(([query], i) => (
              <button type="button" key={query} aria-pressed={!i}>
                {query}
              </button>
            ))}
          </div>
          <div className="stack serp" id="ranks">
            {rankings.map(([query, pos], i) => (
              <div className={`pn${i ? '' : ' on'}`} key={query} inert={i > 0}>
                <div className="lq">
                  <Glass />
                  {query}
                </div>
                <div className="rk">
                  <div className="rs you">
                    <i />
                    <span>
                      <b>Best Cleaning &amp; Painting</b>
                      bestcleaningandpainting.services
                    </span>
                  </div>
                  <div className="rs" aria-hidden="true">
                    <i />
                    <span>
                      <s />
                      <s />
                    </span>
                  </div>
                  <div className="rs" aria-hidden="true">
                    <i />
                    <span>
                      <s />
                      <s />
                    </span>
                  </div>
                  <p className="avg">
                    Average position <b>{pos}</b>
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="cap l">
            A new domain, three months old. These are the searches where the site already shows at the top of Google, not a
            promise about yours.
          </p>
        </div>
      </div>
    </section>
  )
}

function Measured() {
  return (
    <section className="meas blue scr">
      <div className="wrap">
        <div className="top">
          <h2>
            Measured, <em>not claimed</em>
          </h2>
          <p>Google PageSpeed Insights, mobile, run on 30 September 2026.</p>
        </div>
        <ul className="rings">
          {scores.map(([value, label], i) => (
            <li key={label}>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="52" />
                {/* the last one is layout shift, where 0 is the best result, so its ring is full */}
                <circle cx="60" cy="60" r="52" pathLength="100" style={{ '--to': i == 3 ? 0 : 100 - value }} />
              </svg>
              <b>{value}</b>
              <span>{label}</span>
            </li>
          ))}
        </ul>
        <div className="after">
          <p>Accessibility sits at 88, just under the 90 we aimed for. That one is on the list, not hidden.</p>
          <a
            className="b w"
            href="https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fbestcleaningandpainting.services"
            target="_blank"
            rel="noopener noreferrer"
          >
            Test it yourself
          </a>
        </div>
      </div>
    </section>
  )
}

function Working() {
  return (
    <section className="wrk scr">
      <div className="wrap two">
        <div className="head">
          <h2>
            Working with a developer in India, <em>from Australia</em>
          </h2>
          <ul>
            {working.map(([title, text]) => (
              <li key={title}>
                <Tick />
                <span>
                  <strong>{title}:</strong> {text}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="vis est clock">
          <p>
            <strong>Time zones:</strong> Patiala is 4.5 hours behind Melbourne (5.5 during daylight saving), so Melbourne
            afternoons overlap the working day in Patiala.
          </p>
          <div className="row">
            <label htmlFor="mt">Time in Melbourne</label>
            <output id="mout" htmlFor="mt">
              3:00 pm
            </output>
            <input type="range" id="mt" min="7" max="22" defaultValue="15" />
          </div>
          <Seg name="dst" label="Season" options={['Daylight saving', 'Standard time']} />
          <div className="res" aria-live="polite">
            <span>Time in Patiala</span>
            <b id="pout">9:30 am</b>
            <p id="pmsg">Daytime for both. A good time for a call.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function MelbourneCaseStudy() {
  return (
    <>
      <JsonLd data={articleSchema} />
      <HomeDemos>
        <Demos page="melbourne">
          <Hero
            title={
              <>
                A Melbourne cleaning and painting website, <em>built from India</em>
              </>
            }
            sub="Case study · Melbourne, Australia"
            text="Best Cleaning & Painting Services wanted a website where every page pushes a visitor to call or ask for a free quote. It was designed, built and delivered from Patiala, India, over WhatsApp and email. This is how that went, including the parts that changed along the way."
            cta="Message on WhatsApp"
            msg={WHATSAPP}
            more={['Open the live site', 'https://bestcleaningandpainting.services']}
          >
            <Site img="best" url="bestcleaningandpainting.services" name="Best Cleaning & Painting Services" eager />
          </Hero>

          <section className="brief scr">
            <div className="wrap two">
              <div className="head">
                <h2>
                  The <em>brief</em>
                </h2>
                <p>
                  The client found EaseBuilds through a Google search. The brief: five pages (Home, Services, Gallery, About and
                  Contact), a premium look, fast on mobile, and a free-quote request that takes as little effort as possible.
                  They would supply their own job photos as the build went on. Work started on 9 June 2026.
                </p>
              </div>
              <figure className="vis said">
                <blockquote>
                  &ldquo;We found EaseBuilds on Google. They showed us a sample homepage before the full build, made every
                  change we asked for, and the site now shows up at the top of Google for mattress cleaning in Melbourne.&rdquo;
                </blockquote>
                <figcaption>Best Cleaning &amp; Painting Services, Melbourne</figcaption>
              </figure>
            </div>
          </section>

          <Results />
          <Process
            id="tl"
            className="proc wh"
            title={
              <>
                How the <em>project ran</em>
              </>
            }
            steps={timeline.map(([short, title, description]) => ({ short, title, description }))}
          />
          <Reasons
            id="blt"
            className="why built"
            title={
              <>
                What was <em>built</em>
              </>
            }
            intro="Built with Next.js, React, Tailwind CSS and Framer Motion, hosted on Vercel."
            items={built.map(([icon, title, description]) => ({ title, description, image: `/images/home/${icon}.avif` }))}
          />
          <Measured />
          <Working />
          <section className="fin blue">
            <div className="wrap">
              <h2>
                Running a business <em>in Australia?</em>
              </h2>
              <p>Tell me what you need. You will get a straight answer on whether I am the right fit.</p>
              <div className="go">
                <Wa msg={WHATSAPP}>Message on WhatsApp</Wa>
                <a className="more" href="/portfolio">
                  See the rest of the work
                </a>
              </div>
            </div>
          </section>
        </Demos>
      </HomeDemos>
    </>
  )
}
