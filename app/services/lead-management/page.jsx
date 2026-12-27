import HomeDemos from '@/app/components/home/v2/HomeDemos'
import { Contact, Faq, Steps } from '@/app/components/home/v2/sections'
import Demos from '@/app/components/inner/Demos'
import { Dots, Hero, Other, Panelled, Reasons, Seg, Tick, Ticks, Wa } from '@/app/components/inner/parts'
import QuoteForm from '@/app/components/QuoteForm'
import { BIZ, FAQS, FEATURES, PRICE, QUOTE_INTRO, STEPS, VERTICALS, WHATSAPP } from './data'

const ASK = 'Hi EaseBuilds, I would like a price for EaseBot.'

const LEADS = [
  ['Rahul', '98765 43210', 'call back?', 'Plans sent', 'Tomorrow'],
  ['Priya', '99887 76655', 'price list', 'Booked', 'Friday'],
  ['Amit', '98140 11223', 'who took this??', 'Follow up', 'Today'],
  ['Sneha', '97654 32...', 'number cut off', 'Joined', 'Renews 4 May'],
]

// The same four enquiries, on paper and then in EaseBot.
function Pad() {
  return (
    <>
      <div className="pad" id="pad" data-s="0">
        <Dots>Today</Dots>
        <ul>
          {LEADS.map(([n, num, raw, st, due]) => (
            <li key={n}>
              <b>{n}</b>
              <span className="num">{num}</span>
              <span className="raw">{raw}</span>
              <span className="st">{st}</span>
              <small>{due}</small>
            </li>
          ))}
        </ul>
      </div>
      <Seg name="psel" label="Where enquiries are kept" options={['On a pad', 'In EaseBot']} />
    </>
  )
}

const FACTS = [
  ['₹1,199', 'Per month, whole team'],
  ['30 min', 'From signup to running'],
  ['Flat', 'Never charged per person'],
  ['Yours', 'Live Google Sheet you own'],
]

function Problem() {
  return (
    <section className="prob scr">
      <div className="wrap">
        <h2>
          Your staff writes it on a pad. <em>Then everyone forgets.</em>
        </h2>
        <p className="intro">
          Enquiries arrive all day — a walk-in, a phone call, a DM. They get scribbled somewhere, and by evening nobody remembers
          who still needs calling back. <b>You already paid to get those enquiries.</b>
        </p>
        <ul className="facts">
          {FACTS.map(([v, l]) => (
            <li key={l}>
              <b>{v}</b>
              {l}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Try() {
  const g = BIZ[0]
  return (
    <section className="try blue scr" id="try">
      <div className="wrap">
        <div className="top">
          <h2>
            Try it <em>yourself</em>
          </h2>
          <p>
            Pick your kind of business, then tap any button. <b>This is exactly what your staff sees.</b>
          </p>
        </div>
        <div className="chips" data-glide role="group" aria-label="Kind of business" id="bchips">
          {BIZ.map((b, i) => (
            <button type="button" key={b.id} aria-pressed={!i}>
              {b.label}
            </button>
          ))}
        </div>
        <div className="tryg">
          <div className="device tg">
            <div className="ctop">
              <b>
                <span id="tbiz">{g.biz}</span>
                <small>Team group</small>
              </b>
            </div>
            <div className="tmsg" id="tmsg" role="log" aria-live="polite" tabIndex={0} aria-label="Team chat">
              <p className="me">
                {g.who} {g.num}
              </p>
              <p>
                <b>Saved.</b> What should I send {g.who}?
              </p>
            </div>
            <div className="keys" id="keys">
              {g.keys.map((k, i) => (
                <button type="button" key={i}>
                  {k.k}
                </button>
              ))}
            </div>
          </div>
          <div className="sheet">
            <Dots>Your live Google Sheet</Dots>
            <table>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Number</th>
                  <th scope="col">Last sent</th>
                  <th scope="col">Follow up</th>
                </tr>
              </thead>
              <tbody id="rows">
                <tr>
                  <td>{g.who}</td>
                  <td>{g.num}</td>
                  <td>Nothing yet</td>
                  <td>Today</td>
                </tr>
              </tbody>
            </table>
            <p className="hint">Names and numbers are examples. Every button updates the list.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

const HOW = [
  [
    'step-chat',
    'Someone enquires',
    'Your staff types their name and number into your team group — Rahul 9876543210. That is it.',
  ],
  ['ic-dash', 'EaseBot saves it', 'Checks if they have enquired before, saves them to your list, and shows your buttons.'],
  [
    'ic-bot',
    'Tap one button',
    'WhatsApp opens with the message already written and addressed to them. Your staff just hits send.',
  ],
]

const USE = [
  {
    title: 'Nothing to install',
    description:
      'Most business software fails because nobody opens it. EaseBot runs inside Telegram, a free app your team probably already has. No training.',
    image: '/images/home/step-chat.avif',
  },
  {
    title: 'Access is the group',
    description:
      'Add someone to the team group and they can use it. Remove them and access is gone. That is the whole permission system.',
    image: '/images/home/ic-gear.avif',
  },
  {
    title: 'Sent from your number',
    description:
      'Messages go from your own WhatsApp, tapped by your own staff. Your customers see you, not a broadcast from some platform.',
    image: '/images/home/ic-bot.avif',
  },
]

function App() {
  return (
    <section className="appx blue scr">
      <div className="wrap two">
        <div className="head">
          <h2>
            And a proper app, at <em>your own web address</em>
          </h2>
          <p>
            Some people live in the group chat. Others want to see the whole list. You get both, and they are the same thing —{' '}
            <b>a customer added in the group is on the app the same second.</b>
          </p>
          <div className="chips" data-glide data-panels="xstack" role="group" aria-label="The app" id="xchips">
            <button type="button" aria-pressed="true">
              Your own app
            </button>
            <button type="button" aria-pressed="false">
              It reminds you
            </button>
          </div>
          <div className="stack" id="xstack">
            <div className="pn on">
              <h3>yourname.easebuilds.in</h3>
              <p>
                Your name, your colours, your logo. Open it once in Chrome, tap add to home screen, and it sits on the phone like
                any other app. Add a customer, search the list, work through who is still waiting, open a ready WhatsApp message,
                read your numbers.
              </p>
            </div>
            <div className="pn" inert>
              <h3>It taps you on the shoulder</h3>
              <p>
                A membership coming up for renewal, a package about to run out — the phone buzzes that morning, even with the app
                closed. And there is a Today screen listing everything due, so a missed notification is never a missed renewal.
              </p>
            </div>
          </div>
          <p className="small">
            One price covers all of it. The app is not a bigger plan — it is the same product, on a different screen.
          </p>
        </div>
        <div className="vis">
          <div className="device phn" id="ph" data-s="0" role="img" aria-label="Example Today screen with four customers due">
            <div className="nt">
              <b>FitZone</b>
              Rahul&apos;s membership renews tomorrow
            </div>
            <div className="pt">
              <small>FitZone</small>
              <b>Today</b>
            </div>
            {[
              ['Rahul', 'Renewal tomorrow'],
              ['Priya', 'Asked for plans'],
              ['Amit', 'Call back, 5 pm'],
              ['Sneha', 'Trial finished'],
            ].map(([n, t]) => (
              <div className="pr" key={n}>
                <i>{n[0]}</i>
                <span>
                  <b>{n}</b>
                  {t}
                </span>
                <u>Message</u>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const pick = (...n) => (
  <ul className="fg">
    {n.map((i) => (
      <li key={i}>
        <Tick />
        <span>
          <b>{FEATURES[i][0]}</b>
          {FEATURES[i][1]}
        </span>
      </li>
    ))}
  </ul>
)

function Price() {
  return (
    <section className="cost blue scr" id="price">
      <div className="wrap two">
        <div className="head">
          <h2>
            One price for <em>your whole team</em>
          </h2>
          <p>
            Most systems charge you for every single person who uses them. A team of five ends up paying five times over, every
            month. <b>We don’t work like that.</b>
          </p>
          <Ticks
            items={[
              'Everyone included. Never per person, however big your team gets.',
              'Running in 30 minutes. We write your messages and set up your team.',
              'No contract. If it isn’t saving you time, stop.',
            ]}
          />
        </div>
        <div className="vis est" id="pest">
          <div className="row">
            <label htmlFor="pr">People using it</label>
            <output id="pout" htmlFor="pr">
              5 people
            </output>
            <input type="range" id="pr" min="1" max="20" defaultValue="5" />
          </div>
          <div className="row">
            <span>Pay</span>
            <Seg name="pay" label="Pay" options={['Monthly', 'Yearly']} />
          </div>
          <div className="res" aria-live="polite">
            <div>
              <span>EaseBot, from</span>
              <b>₹{PRICE.monthly.toLocaleString('en-IN')} a month</b>
            </div>
            <div>
              <span>Setup, one time</span>
              <b id="pset">₹{PRICE.setup.toLocaleString('en-IN')}</b>
            </div>
            <p id="pnote">One bill for 5 people. Charged per person, it would be 5 bills.</p>
          </div>
          <Wa light={false} msg={ASK} id="psend">
            Get My Price
          </Wa>
          <p className="small">{PRICE.note}</p>
        </div>
      </div>
    </section>
  )
}

export default function LeadManagement() {
  return (
    <HomeDemos>
      <Demos page="easebot">
        <Hero
          title={
            <>
              WhatsApp <em>Lead Management</em> for Small Business
            </>
          }
          sub="Every enquiry recorded. Every follow-up remembered."
          text={
            <>
              Your staff types a name and number into Telegram — EaseBot{' '}
              <b>saves it, writes the WhatsApp message, and reminds you to follow up</b>. Messages go from your own number, so
              your customers see you, not a broadcast. No WhatsApp Business API, no Meta verification, no per-message charges.
            </>
          }
          cta="Get My Price"
          msg={ASK}
          more={['Try it yourself', '#try']}
        >
          <Pad />
        </Hero>
        <Problem />
        <Try />
        <Steps
          steps={HOW}
          title={
            <>
              Here’s exactly <em>what happens</em>
            </>
          }
          intro="Three steps. Your staff learns it in one try."
        />
        <Reasons
          id="u"
          title={
            <>
              Your staff will <em>actually use it</em>
            </>
          }
          items={USE}
        />
        <App />
        <Panelled
          id="fstack"
          plain
          title={
            <>
              Everything <em>it does</em>
            </>
          }
          tabs={[
            { label: 'Enquiries', node: pick(0, 1, 2, 5, 6, 9) },
            { label: 'Follow-ups', node: pick(3, 4, 13, 14, 7) },
            { label: 'Your control', node: pick(8, 10, 11, 12, 15) },
          ]}
        />
        <section className="vert">
          <div className="wrap">
            <h2>
              Works for businesses <em>like yours</em>
            </h2>
            <p className="intro">Set up around how you actually work — your buttons, your messages, your follow-ups.</p>
            <ul>
              {VERTICALS.map(([name, what, I]) => (
                <li key={name}>
                  <i>
                    <I aria-hidden="true" />
                  </i>
                  <span>
                    <b>{name}</b>
                    {what}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Price />
        <Faq
          faqs={FAQS}
          title={
            <>
              Things <em>people ask</em>
            </>
          }
        />
        <section className="qsec scr" id="quote">
          <div className="wrap">
            <h2>
              Five <em>quick questions</em>
            </h2>
            <p className="intro">Answer these and we’ll open WhatsApp with everything filled in. You just hit send.</p>
            <QuoteForm steps={STEPS} intro={QUOTE_INTRO} whatsapp={WHATSAPP} title="EaseBot" />
          </div>
        </section>
        <Other not="/services/lead-management" />
        <Contact
          title={
            <>
              Stop losing enquiries <em>to a notepad</em>
            </>
          }
          text="Tell us how you work and we’ll set it up around that. Running the same day."
          link={['Need something custom?', '/services/business-automation']}
        />
      </Demos>
    </HomeDemos>
  )
}
