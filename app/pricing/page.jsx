// /pricing: "how pricing works", not a package menu. The URL earns impressions for
// "cost" and "charges", so its title, H1 and copy are kept as they were.
import HomeDemos from '@/app/components/home/v2/HomeDemos'
import { Contact, Faq, Prices, Steps } from '@/app/components/home/v2/sections'
import Demos from '@/app/components/inner/Demos'
import { Hero, Reasons, Seg, Tick, Ticks, Wa } from '@/app/components/inner/parts'
import {
  ALWAYS_INCLUDED,
  EASEBOT_MONTHLY,
  ENTRY_PRICE,
  MAINTENANCE_MONTHLY,
  PRICE_DRIVERS,
  QUOTE_STEPS,
  pricingFAQs,
} from '@/lib/pricingData'

const ASK = 'Hi EaseBuilds, I would like a price for a website.'
const inr = (n) => `₹${n.toLocaleString('en-IN')}`

// label, price, what the list is, list, small print
const SLIPS = [
  [
    'Landing page',
    inr(ENTRY_PRICE),
    'All of this is included',
    ['Domain for the first year', 'Hosting for the first year', 'Putting it live'],
    'From the second year, domain and hosting are charged at actual cost.',
  ],
  [
    'Website',
    'Custom quote',
    'What the price looks at',
    ['How many different page designs', 'What it has to connect to', 'How much content is ready'],
    'You get one fixed figure before any work starts.',
  ],
  [
    'Store',
    'Custom quote',
    'What the price looks at',
    ['How your products are organised', 'Payments and delivery', 'Links to billing or stock'],
    'You get one fixed figure before any work starts.',
  ],
  [
    'Software',
    'Custom quote',
    'What the price looks at',
    ['Who will use it', 'What it has to keep track of', 'What it has to connect to'],
    'You get one fixed figure before any work starts.',
  ],
]

function Slip() {
  return (
    <div className="est slip">
      <Seg name="ssel" label="What you are building" options={SLIPS.map((s) => s[0])} data-panels="slips" />
      <div className="stack" id="slips">
        {SLIPS.map(([name, price, head, list, foot], i) => (
          <div className={`pn${i ? '' : ' on'}`} key={name} inert={i > 0}>
            <p className="amt">{price}</p>
            <p className="lh">{head}</p>
            <Ticks items={list} />
            <p className="ft">{foot}</p>
          </div>
        ))}
      </div>
      <p className="half">
        <span>Half to start</span>
        <span>Half on delivery</span>
      </p>
    </div>
  )
}

// What goes missing when each ALWAYS_INCLUDED item is skipped, in the same order.
const SKIPPED = [
  'Hard to read and tap on a phone',
  'Browsers warn that it is not secure',
  'Google has less to go on',
  'Visitors wait for it to open',
  'You cannot see who visits',
  'Moving away means starting again',
]

function Included() {
  return (
    <section className="incl blue scr">
      <div className="wrap">
        <div className="top">
          <h2>
            In every build, <em>at any price</em>
          </h2>
          <p>These are not upgrades. A cheap site that skips them is not cheaper, it is unfinished.</p>
        </div>
        <Seg name="isel" label="Show" options={['What you get', 'If it is skipped']} />
        <ul id="ilist" data-s="0">
          {ALWAYS_INCLUDED.map((item, i) => (
            <li key={item}>
              <i>
                <Tick />
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 7l10 10M17 7 7 17" />
                </svg>
              </i>
              <span>
                <b>{item}</b>
                <small>{SKIPPED[i]}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// One drawing of a page. k picks which blocks it has.
const SHAPES = ['M5 6h20v9H5zM5 19h9v9H5zM17 19h8v9h-8z', 'M5 6h8v22H5zM17 6h8v9h-8zM17 19h8v9h-8z', 'M5 6h20v5H5zM5 15h20v5H5zM5 24h20v5H5z', 'M5 6h9v9H5zM17 6h8v9h-8zM5 19h20v9H5z', 'M5 6h20v16H5zM5 26h20v3H5z']
const Sheets = ({ same }) => (
  <div className="shs">
    {SHAPES.map((d, i) => (
      <svg viewBox="0 0 30 35" key={i}>
        <rect x="1" y="1" width="28" height="33" rx="3" />
        <path d={SHAPES[same ? 0 : i]} />
      </svg>
    ))}
  </div>
)
const Two = ({ less, more }) => (
  <div className="jobs">
    <div>
      <b>Smaller job</b>
      {less}
    </div>
    <div>
      <b>Bigger job</b>
      {more}
    </div>
  </div>
)
const Rows = ({ items, off }) => (
  <ul className={off ? 'off' : ''}>
    {items.map((x) => (
      <li key={x}>{x}</li>
    ))}
  </ul>
)
const DRAWN = [
  <Two
    key="a"
    less={
      <>
        <Sheets same />
        <p>Five pages, one layout</p>
      </>
    }
    more={
      <>
        <Sheets />
        <p>Five pages, five layouts</p>
      </>
    }
  />,
  <Two key="b" less={<Rows items={['Your site']} />} more={<Rows items={['Your site', 'Payments', 'Bookings', 'Your sheet']} />} />,
  <Two
    key="c"
    less={<Rows items={['Words ready', 'Photos ready', 'Logo ready']} />}
    more={<Rows off items={['Words to write', 'Photos to find', 'Logo to make']} />}
  />,
  <Two
    key="d"
    less={<Rows items={['Week 1', 'Week 2', 'Week 3']} />}
    more={<Rows items={['Everything in one week', 'Other work moved']} />}
  />,
]

function Fixed() {
  return (
    <section className="fixd blue scr">
      <div className="wrap">
        <div className="top">
          <h2>
            The two things that do have <em>a fixed price</em>
          </h2>
          <p>Both are optional, and both are the same price for everyone. Switch on what you want.</p>
        </div>
        <div className="fx" id="fx">
          {[
            [
              'Website maintenance',
              MAINTENANCE_MONTHLY,
              '',
              'Content updates, security patches, backups and uptime monitoring. Plenty of clients do not take it, and that is fine — you own the site either way.',
            ],
            [
              'EaseBot lead management',
              EASEBOT_MONTHLY,
              'from ',
              'Records every enquiry, writes the follow-up and reminds you before a renewal is due. For the whole team, not per person.',
              ['See how it works', '/services/lead-management'],
            ],
          ].map(([name, price, from, text, link]) => (
            <div key={name}>
              <h3>
                <label>
                  {name}
                  <input type="checkbox" role="switch" data-n={name} data-p={price} data-f={from} />
                </label>
              </h3>
              <p className="amt">
                {from}
                {inr(price)}
                <small> a month</small>
              </p>
              <p>{text}</p>
              {link && (
                <a className="more" href={link[1]}>
                  {link[0]}
                </a>
              )}
            </div>
          ))}
        </div>
        <div className="fsum">
          <p aria-live="polite">
            Every month <b id="fmon">₹0</b>
            <span id="fnote">Nothing switched on. You still own the site.</span>
          </p>
          <Wa msg={ASK} id="fsend" light={false}>
            Send this on WhatsApp
          </Wa>
        </div>
      </div>
    </section>
  )
}

export default function PricingPage() {
  return (
    <HomeDemos>
      <Demos page="pricing">
        <Hero
          title={
            <>
              What a website <em>actually costs</em>
            </>
          }
          sub={`Builds start at ${inr(ENTRY_PRICE)}.`}
          text="There is no package ladder above that, because the real number depends on what you are building. Tell us what you need and you get one fixed figure for your actual scope — agreed before any work starts."
          cta="Get a price on WhatsApp"
          msg={ASK}
          more={['Call us', 'tel:+916283380110']}
          note="4.9 on Google · One figure, agreed up front · 2-3 week delivery · You own the code"
        >
          <Slip />
        </Hero>
        <Prices here />
        <Included />
        <Reasons
          id="m"
          title={
            <>
              What <em>moves the number</em>
            </>
          }
          intro="Four things decide what a build costs. None of them is a tier you have to pick from."
          items={PRICE_DRIVERS.map((d) => ({ title: d.title, description: d.body }))}
          visual={DRAWN}
        />
        <Fixed />
        <Steps
          steps={['step-chat', 'ic-search', 'step-globe'].map((icon, i) => [icon, QUOTE_STEPS[i].title, QUOTE_STEPS[i].body])}
          title={
            <>
              How you <em>get a number</em>
            </>
          }
        />
        <Faq
          faqs={pricingFAQs}
          title={
            <>
              Website Development Pricing <em>Questions Answered</em>
            </>
          }
          intro="Common questions about our website development pricing in Patiala Punjab India"
        />
        <Contact
          title={
            <>
              Tell us what you <em>are building</em>
            </>
          }
          text="Describe it in a message and you will get a real figure back, from the person who would build it."
          link={['Use the contact form', '/contact']}
        />
      </Demos>
    </HomeDemos>
  )
}
