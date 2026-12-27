import HomeDemos from '@/app/components/home/v2/HomeDemos'
import { Contact, Icon, Reviews } from '@/app/components/home/v2/sections'
import Demos from '@/app/components/inner/Demos'
import { Hero, Other, Reasons, Seg } from '@/app/components/inner/parts'
import { CHAT } from './data'

const VALUES = [
  {
    title: 'Innovation & Simplicity',
    description:
      'You get a site your customers can use without thinking about it, and that I can explain to you without jargon.',
    image: '/images/home/ic-web.avif',
  },
  {
    title: 'Speed & Performance',
    description:
      'Your site is live in two to three weeks, and it loads fast on the mid-range Android phone most of your customers are actually using.',
    image: '/images/home/ic-dash.avif',
  },
  {
    title: 'Partnership & Trust',
    description:
      'You reach me directly after launch, in Hindi, Punjabi or English, and I am in Patiala if it is easier to meet.',
    image: '/images/home/step-chat.avif',
  },
  {
    title: 'Passion & Excellence',
    description:
      'I take on few projects at a time, so yours is not queued behind a dozen others waiting for attention.',
    image: '/images/home/ic-gear.avif',
  },
]

// value, label, small line, where to check it
const STATS = [
  ['15', 'Projects Shipped', 'client sites and systems', '/portfolio', 'See the work'],
  ['10', 'Systems Live', 'running in production', '/services/business-automation', 'What they do'],
  ['2-3', 'Weeks Delivery', 'for a normal website', '/pricing', 'How it is priced'],
  ['4.9', 'Google Rating', 'from real clients', 'https://www.google.com/maps?cid=15831582202991408922', 'Read the reviews'],
]

const BUILT = [
  ['step-code', 'Modern Development', '/services/custom-website-design', 'React, Next.js, & latest technologies'],
  ['ic-web', 'Creative Design', '/portfolio', 'Clear layouts, designed around your customer'],
  ['ic-dash', 'Mobile First', '/services/custom-website-design', '100% responsive across all devices'],
  ['ic-search', 'SEO Focused', '/services/seo-services', 'Built to rank & drive traffic'],
]

const Person = ({ label, you }) => (
  <li className={you ? 'you' : ''}>
    <i>
      <Icon d="M5 20a7 7 0 0 1 14 0">
        <circle cx="12" cy="8" r="4" />
      </Icon>
    </i>
    {label}
  </li>
)

function Chain() {
  return (
    <>
      <div className="chn" id="chn" data-s="1">
        <div className="stack">
          <ol className="pn">
            <Person label="You" you />
            <Person label="Sales person" />
            <Person label="Account manager" />
            <Person label="A team you never meet" />
            <li className="end1">Your website</li>
          </ol>
          <ol className="pn on">
            <Person label="You" you />
            <Person label="Nitin, who builds it" you />
            <li className="end1">Your website</li>
          </ol>
        </div>
      </div>
      <Seg name="csel" label="Who you talk to" options={['Many agencies', 'EaseBuilds']} on={1} />
    </>
  )
}

export default function AboutPage() {
  return (
    <HomeDemos>
      <Demos page="about">
        <Hero
          title={
            <>
              You talk to the person <em>who builds your site</em>
            </>
          }
          sub="No account manager, no handover, no team you never meet."
          text="EaseBuilds is one developer in Patiala — I scope your project, write the code and stay on the other end of the phone after it ships."
          cta="Message Nitin"
          msg="Hi Nitin, I would like to talk about my project."
          more={['Our story', '#our-story']}
        >
          <Chain />
        </Hero>

        <section className="story scr" id="our-story">
          <div className="wrap">
            <h2>
              Why EaseBuilds is one person, <em>and why that suits you</em>
            </h2>
            <div className="sty">
              <div>
                <p>
                  If you run a business in <strong>Patiala</strong>, you have probably been quoted a lot of money for a website
                  by someone who then handed you to a team you never met. I started <strong>EaseBuilds</strong> to do the
                  opposite: one developer, one price agreed before the work starts, and a site you can actually get changed
                  later.
                </p>
                <p>
                  So far that is <strong>15 projects shipped</strong> — 5 client websites, one of them for a business in
                  Melbourne, and 10 automation systems running in production right now. It is a short list, and I would rather
                  show you it than round it up.
                </p>
                <p>
                  Being in Patiala means we can meet in person when that is easier, and talk in Hindi, Punjabi or English —
                  whichever you would rather explain your business in. That, plus the work itself:{' '}
                  <a href="/services/custom-website-design">custom website design</a>,{' '}
                  <a href="/services/custom-website-design">e-commerce development</a>, and{' '}
                  <a href="/services/seo-services">SEO services</a>.
                </p>
              </div>
              <div className="aft">
                <h3>The site does not end at handover</h3>
                <p>
                  When you need a price changed, a page added or something fixed six months from now, you message the same
                  number and reach the same developer. No ticket queue, and nobody has to be brought up to speed on your
                  project first.
                </p>
                <div className="chips" data-glide role="group" aria-label="Six months later" id="aq">
                  {CHAT.map(([name], i) => (
                    <button type="button" key={name} aria-pressed={!i}>
                      {name}
                    </button>
                  ))}
                </div>
                <div className="say" id="say" aria-live="polite">
                  <p className="me">{CHAT[0][1]}</p>
                  <p>{CHAT[0][2]}</p>
                </div>
                <small>Example messages</small>
              </div>
            </div>
          </div>
        </section>

        <section className="sofar blue scr">
          <div className="wrap">
            <div className="top">
              <h2>
                The work <em>so far</em>
              </h2>
              <p>Every number here is one you can ask me to show you. Or check it yourself.</p>
            </div>
            <ul className="stt">
              {STATS.map(([value, label, small, href, link]) => (
                <li key={label}>
                  <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
                    <b>{value}</b>
                    <strong>{label}</strong>
                    <span>{small}</span>
                    <u>{link}</u>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Reviews />
        <Reasons
          id="v"
          title={
            <>
              What you can <em>hold me to</em>
            </>
          }
          intro="Four commitments, on every project. EaseBuilds is a web developer in Patiala, Punjab, and this is how I work."
          items={VALUES}
        />
        <Other
          title={
            <>
              What you <em>get built</em>
            </>
          }
          intro="The stack behind every EaseBuilds site"
          items={BUILT}
        />
        <Contact
          title={
            <>
              Let&apos;s Build Something <em>Amazing Together</em>
            </>
          }
          text="Tell me what you need and get a fixed price from the person who builds it. Free consultation, no hidden costs."
          link={['Use the contact form', '/contact']}
        />
      </Demos>
    </HomeDemos>
  )
}
