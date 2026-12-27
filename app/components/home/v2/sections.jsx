import { REVIEWS } from '@/lib/reviews'
import { waLink } from '@/lib/wa'

// Server-rendered homepage sections. Everything that moves is wired up later by
// demos.js, so the text, links and layout never wait for JavaScript.
const img = (name) => `/images/home/${name}.avif`

export function Pic({ name, w, h, alt = '', eager, ...rest }) {
  // Plain <img>: these are already AVIF at display size, so the image optimiser has nothing to add.
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={img(name)}
      width={w}
      height={h}
      alt={alt}
      decoding="async"
      {...(eager ? { fetchPriority: 'high' } : { loading: 'lazy' })}
      {...rest}
    />
  )
}

export function Icon({ d, children }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {d && <path d={d} />}
      {children}
    </svg>
  )
}

export function Act({ price, note, cta, msg, href, link, light }) {
  return (
    <div className="act">
      <p className="tagp">
        <b>{price}</b>
        <span>{note}</span>
      </p>
      <div className="go">
        <a className={light ? 'b w' : 'b'} href={waLink(msg)} target="_blank" rel="noopener noreferrer">
          {cta}
        </a>
        {href && (
          <a className="more" href={href}>
            {link}
          </a>
        )}
      </div>
    </div>
  )
}

const PROJECTS = [
  ['best', 'Best Cleaning & Painting', 'Best Cleaning'],
  ['c3', 'C3 Career Consultants', 'C3 Career'],
  ['modgill', 'Modgill Travels', 'Modgill Travels'],
  ['tape', 'Tape India', 'Tape India'],
]

export function Hero() {
  return (
    <section className="hero blue scr">
      <div className="wrap two">
        <div className="head">
          <h1>
            <em>Website design</em> in Patiala for local businesses
          </h1>
          <p>
            Websites, WhatsApp and Telegram bots, business software and videos. <b>Designed and built by Nitin</b> and the EaseBuilds studio.
          </p>
        </div>
        <div className="act">
          <div className="go">
            <a
              className="b w"
              href={waLink('Hi EaseBuilds, I would like to talk about a project.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Tell us what you need
            </a>
            <p className="tagp">
              <b>₹2,999</b>
              <span>landing page, first-year domain and hosting included</span>
            </p>
          </div>
        </div>
        <div className="vis show go" id="show" role="group" aria-label="Our projects">
          <button className="peek l" id="pl" aria-label="Previous project">
            <Pic name="t-tape" w={480} h={300} />
          </button>
          <button className="peek r" id="pr" aria-label="Next project">
            <Pic name="t-c3" w={480} h={300} />
          </button>
          <div className="browser">
            <div className="bar">
              <i />
              <i />
              <i />
              <span id="surl">bestcleaningandpainting.services</span>
            </div>
            <div className="pan">
              <Pic
                id="sd"
                name="best-d"
                w={1000}
                h={2188}
                eager
                srcSet="/images/home/best-d-s.avif 640w, /images/home/best-d.avif 1000w"
                // 213px is deliberate: at 3x it asks for 640px, so every phone takes the light copy
                sizes="(max-width: 799px) 213px, 1000px"
                alt="Best Cleaning & Painting website on a computer"
              />
            </div>
          </div>
          <div className="mob device">
            <div className="pan">
              <Pic id="sm" name="best-m" w={480} h={2830} alt="The same website on a phone" />
            </div>
          </div>
          <div className="names" data-glide>
            {['Foreign client', 'Institution', 'Travel agency', 'Online store'].map((type, i) => (
              <button key={type} aria-pressed={i === 0}>
                {type}
              </button>
            ))}
            <button id="pause" aria-label="Pause the slideshow">
              <Icon d="M7 5h4v14H7zM13 5h4v14h-4z" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Work() {
  return (
    <section className="work scr" id="work">
      <div className="wrap">
        <div className="top">
          <h2>
            Real sites you can <em>scroll through</em>
          </h2>
          <a className="more" href="/portfolio">
            See all our work
          </a>
        </div>
        <div className="viewer">
          <div className="side">
            <div className="tabs" role="tablist" aria-label="Projects" id="ptabs" data-glide>
              {PROJECTS.map((p) => (
                <button role="tab" key={p[0]}>
                  <Pic name={`t-${p[0]}`} w={480} h={300} />
                  <span>{p[2]}</span>
                </button>
              ))}
            </div>
            <div className="info" id="pinfo" aria-live="polite" />
          </div>
          <div className="stage">
            <div className="seg" data-glide role="group" aria-label="Screen size">
              <button aria-pressed="true" data-v="d">
                Computer
              </button>
              <button aria-pressed="false" data-v="m">
                Phone
              </button>
            </div>
            <div className="frame" id="frame">
              <div className="bar" id="purl">
                bestcleaningandpainting.services
              </div>
              <div
                className="scroll"
                id="pscroll"
                tabIndex={0}
                role="region"
                aria-label="Website preview, scrollable"
                data-lenis-prevent
              >
                <Pic id="pimg" name="best-d" w={1000} h={2188} alt="Best Cleaning & Painting website" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Google({ map }) {
  return (
    <section className="goog blue scr" id="services">
      <div className="wrap two">
        <div className="head">
          <h2>
            <em>Found on Google</em> when people search nearby
          </h2>
          <p>
            Most people <b>check Google before they visit</b>. We set up your business profile and your local search.
          </p>
          <div className="chips" role="group" aria-label="Type of business" id="gchips" data-glide>
            {['Dentist', 'Salon', 'Coaching'].map((t, i) => (
              <button key={t} aria-pressed={i === 0}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <Act
          light
          price="₹500"
          note="Google Business Profile setup"
          cta="Ask about Google"
          msg="Hi EaseBuilds, I would like help with Google for my business."
          href="/services/seo-services"
          link="See SEO services"
        />
        <div className="vis map">
          <div className="mapsvg" dangerouslySetInnerHTML={{ __html: map }} />
          <div className="search glass">
            <Icon d="m16.5 16.5 4.5 4.5">
              <circle cx="11" cy="11" r="7" />
            </Icon>
            <span id="gq">dentist near me</span>
          </div>
          <div className="gcard glass" id="gcard" aria-live="polite" />
          <label className="flip glass">
            <span>Before</span>
            <input type="checkbox" role="switch" id="gsw" defaultChecked aria-label="Show the finished profile" />
            <i />
            <span>After</span>
          </label>
        </div>
      </div>
    </section>
  )
}

export function Software() {
  return (
    <section className="soft scr">
      <div className="wrap">
        <div className="top">
          <div>
            <h2>
              Your whole business <em>on one screen</em>
            </h2>
            <p>
              CRMs, dashboards and apps <b>built around how you already work</b>. Go on, press things.
            </p>
          </div>
          <Act
            price="Custom quote"
            note="after we understand your work"
            cta="Ask about software"
            msg="Hi EaseBuilds, I would like software for my business."
            href="/services/lead-management"
            link="See our CRM"
          />
        </div>
        <div className="app">
          <div className="tabs" role="tablist" aria-label="Example systems" id="stabs" data-glide>
            <button role="tab">Library</button>
            <button role="tab">Clinic</button>
            <button role="tab">Shop</button>
          </div>
          <div className="panel" id="spanel" role="tabpanel" aria-label="Example dashboard" />
        </div>
      </div>
    </section>
  )
}

export function Bot() {
  return (
    <section className="bot blue scr">
      <div className="wrap two">
        <div className="head">
          <h2>
            WhatsApp replies <em>while you are busy</em>
          </h2>
          <p>
            A bot answers questions, <b>takes the booking and sends the reminder</b>, on WhatsApp or Telegram. Tap a reply or type your own.
          </p>
        </div>
        <Act
          light
          price="Custom quote"
          note="based on what it needs to do"
          cta="Ask about a bot"
          msg="Hi EaseBuilds, I would like a WhatsApp or Telegram bot for my business."
          href="/services/business-automation"
          link="See automation"
        />
        <div className="vis talk">
          <div className="chat device">
            <div className="ctop">
              <Pic name="ic-bot" w={360} h={360} />
              <b>
                Smile Dental<small id="state">online</small>
              </b>
            </div>
            <div className="msgs" id="msgs" role="log" aria-live="polite" tabIndex={0} aria-label="Chat" />
            <div className="opts" id="opts" />
            <form className="ask" id="ask">
              <input
                id="askin"
                aria-label="Type a message"
                placeholder="How much is cleaning?"
                autoComplete="off"
                maxLength={120}
              />
              <button aria-label="Send">
                <Icon d="M4 12h15M13 6l6 6-6 6" />
              </button>
            </form>
          </div>
          <div className="owner glass">
            <h3>What the clinic sees</h3>
            <p>Tomorrow at an example clinic</p>
            <ol id="day" />
            <div className="toast" id="toast" aria-live="polite">
              <b>Nothing to do yet</b>Book a visit in the chat.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const STEPS = [
  ['step-chat', 'Message', 'Tell us about your business on WhatsApp.'],
  ['ic-web', 'Design', 'You see a sample homepage before the full build.'],
  ['step-code', 'Build', 'We build it and make the changes you ask for.'],
  ['step-globe', 'Launch', 'We put it live and hand it over to you.'],
]

export function Steps({ steps = STEPS, title, intro }) {
  return (
    <section className="how scr">
      <div className="wrap">
        <h2>
          {title || (
            <>
              From first message to <em>live website</em>
            </>
          )}
        </h2>
        {intro && <p className="intro">{intro}</p>}
        <ol style={{ '--n': steps.length }}>
          {steps.map(([icon, title, text]) => (
            <li key={title}>
              <Pic name={icon} w={360} h={360} />
              <span>
                <b>{title}</b>
                {text}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Videos() {
  return (
    <section className="vid blue scr">
      <div className="wrap two">
        <div className="head">
          <h2>
            Videos and posts that <em>show what you sell</em>
          </h2>
          <p>
            Product videos, plus <b>festival, menu and sale posters every month</b>. This is our own promo, made in-house.
          </p>
        </div>
        <Act
          light
          price="from ₹2,999"
          note="a video, or posts from ₹999 a month"
          cta="Ask about videos"
          msg="Hi EaseBuilds, I would like videos or posts for my business."
          href="/services/motion-graphics-reels-posts"
          link="See more videos"
        />
        <div className="vis fan">
          <button className="post l" data-p="1" aria-label="Enlarge the coffee offer poster">
            <Pic name="post1" w={588} h={735} alt="Sample coffee offer poster" />
          </button>
          <button className="post r" data-p="2" aria-label="Enlarge the Diwali poster">
            <Pic name="post2" w={587} h={735} alt="Sample Diwali offer poster" />
          </button>
          <div className="phone">
            <video
              id="teaser"
              muted
              loop
              playsInline
              preload="none"
              poster={img('promo')}
              width={432}
              height={768}
              aria-label="Silent preview of the EaseBuilds services video"
            >
              <source src="/images/home/teaser.mp4" type="video/mp4" />
            </video>
            <button className="playbtn" id="play">
              <Icon d="M8 5v14l11-7z" />
              Play <span>with sound</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

const PRICES = [
  [
    'Websites',
    'web',
    [['Landing page, first-year domain and hosting', 2999], ['Multi-page website'], ['Online store'], ['Mobile app']],
  ],
  ['Software', 'dash', [['CRM'], ['Management system'], ['Dashboard'], ['WhatsApp or Telegram bot, automation']]],
  ['Google and care', 'search', [['Google Business Profile setup', 500], ['SEO'], ['Website maintenance', 999, '', 'm']]],
  [
    'Videos and posts',
    'play',
    [
      ['Motion graphics video', 2999, 'from'],
      ['Posts and posters', 999, 'from', 'm'],
      ['Reel editing, by our partner Best Edits', 399, 'from'],
    ],
  ],
]

export function Prices({ here }) {
  return (
    <section className="calc scr" id="prices">
      <div className="wrap">
        <div className="top">
          <h2>
            Tick what you need, <em>see the price</em>
          </h2>
          {!here && (
            <a className="more" href="/pricing">
              Full pricing details
            </a>
          )}
        </div>
        <div className="tabs ctabs" role="group" aria-label="Service group" id="ctabs" data-glide>
          {PRICES.map((g, i) => (
            <button type="button" key={g[0]} aria-pressed={i === 0}>
              {g[0]}
            </button>
          ))}
        </div>
        <form id="form">
          {PRICES.map(([title, icon, rows], i) => (
            <fieldset key={title} className={i === 0 ? 'on' : ''}>
              <legend>
                <Pic name={`ic-${icon}`} w={52} h={52} />
                {title}
              </legend>
              {rows.map(([name, price, from, per]) => (
                <label className="opt" key={name}>
                  <input type="checkbox" data-n={name} data-p={price || 0} data-f={from || ''} data-m={per || ''} />
                  <span>{name}</span>
                  <b>
                    {price ? `${from ? 'from ' : ''}₹${price.toLocaleString('en-IN')}${per ? ' a month' : ''}` : 'Custom quote'}
                  </b>
                </label>
              ))}
            </fieldset>
          ))}
        </form>
        <aside className="sum" aria-live="polite">
          <div>
            <span>One-time</span>
            <b id="one">₹0</b>
          </div>
          <div>
            <span>Every month</span>
            <b id="mon">₹0</b>
          </div>
          <p id="note">Tick a service to start.</p>
          <a
            className="b w"
            id="send"
            href={waLink('Hi EaseBuilds, I would like to talk about a project.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            Send my list on WhatsApp
          </a>
        </aside>
      </div>
    </section>
  )
}

export function Quote() {
  return (
    <section className="proof scr">
      <div className="wrap">
        <figure className="quote">
          <div>
            <h2>
              You talk to the <em>person who builds it</em>
            </h2>
            <blockquote>
              “We found EaseBuilds on Google. They showed us a sample homepage before the full build,{' '}
              <b>made every change we asked for</b>, and the site now shows up at the top of Google for mattress cleaning in
              Melbourne.”
            </blockquote>
            <figcaption>Best Cleaning &amp; Painting Services, Melbourne</figcaption>
            <a className="b w" href="/portfolio/best-cleaning-and-painting-melbourne">
              Read how we built it
            </a>
          </div>
          <div className="pic">
            <Pic name="best-d" w={1000} h={2188} />
          </div>
        </figure>
      </div>
    </section>
  )
}

// A slow belt of real review lines. CSS moves it; hover, focus or the button stops it.
// demos.js adds the second copy that closes the loop, so the text is in the page once.
export function Reviews() {
  const cards = (
    <ul>
      {REVIEWS.map(([text, name, from]) => (
        <li key={name}>
          <blockquote>{text}</blockquote>
          <p>
            <b>{name}</b>
            {from}
          </p>
        </li>
      ))}
    </ul>
  )
  return (
    <section className="revs">
      <div className="wrap top">
        <h2>
          What our <em>clients say</em>
        </h2>
        <div>
          <label className="hold">
            <input type="checkbox" />
            Pause
          </label>
          <a className="more" href="https://www.google.com/maps?cid=15831582202991408922" target="_blank" rel="noopener noreferrer">
            Read them on Google
          </a>
        </div>
      </div>
      <div className="belt" role="region" aria-label="Client reviews" tabIndex={0}>
        <div>{cards}</div>
      </div>
    </section>
  )
}

export function Faq({ faqs, title, intro }) {
  return (
    <section className="faq scr" id="questions">
      <div className="wrap">
        <div>
          <h2>
            {title || (
              <>
                Questions <em>people ask us</em>
              </>
            )}
          </h2>
          {intro && <p className="intro">{intro}</p>}
          <form className="askme" id="askme">
            <label htmlFor="myq">Yours is not here? Ask it.</label>
            <textarea id="myq" maxLength={400} placeholder="Type your question" />
            <button className="b">Send on WhatsApp</button>
          </form>
        </div>
        <div className="qas" id="qas">
          {faqs.map((q, i) => (
            <div className={`qa${i === 0 ? ' on' : ''}${i > 5 ? ' extra' : ''}`} key={q.question}>
              <h3>
                <button aria-expanded={i === 0} aria-controls={`q${i}`}>
                  {q.question}
                  <i />
                </button>
              </h3>
              <div className="ans" id={`q${i}`}>
                <div>
                  <p>{q.answer}</p>
                </div>
              </div>
            </div>
          ))}
          {faqs.length > 6 && (
            <button className="moreq" id="moreq">
              Show {faqs.length - 6} more questions
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

const NEEDS = [
  ['a website', 'Website'],
  ['a WhatsApp or Telegram bot', 'WhatsApp or Telegram bot'],
  ['business software', 'Software'],
  ['help with Google', 'Google'],
  ['videos or posts', 'Videos and posts'],
]
const Arrow = () => <Icon d="m9 5 7 7-7 7" />

export function Contact({ title, text, link }) {
  const ways = [
    [
      waLink('Hi EaseBuilds, I would like to talk about a project.'),
      'WhatsApp',
      'Send a message any time',
      <Icon key="i" d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />,
    ],
    [
      'tel:+916283380110',
      'Call',
      'Talk to Nitin',
      <Icon key="i" d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z" />,
    ],
    ['mailto:nitin@easebuilds.in', 'Email', 'Send files and details', <Icon key="i" d="M3 6h18v12H3zM3 7l9 7 9-7" />],
    [
      'https://www.google.com/maps?cid=15831582202991408922',
      'Google Maps',
      'See our profile and reviews',
      <Icon key="i" d="M12 21s7-6.5 7-11.500a7 7 0 0 0-14 0C5 14.5 12 21 12 21z">
        <circle cx="12" cy="9.5" r="2.5" />
      </Icon>,
    ],
  ]
  return (
    <section className="end blue scr">
      <div className="wrap start">
        <div>
          <h2>
            {title || (
              <>
                Tell us about <em>your business</em>
              </>
            )}
          </h2>
          <p>
            {text || (
              <>
                Pick what you need and <b>WhatsApp opens with the message ready</b>.
              </>
            )}
          </p>
          <fieldset className="need" id="need">
            <legend>I need</legend>
            {NEEDS.map(([value, label]) => (
              <label key={value}>
                <input type="checkbox" value={value} />
                {label}
              </label>
            ))}
          </fieldset>
          <a
            className="b w"
            id="go2"
            href={waLink('Hi EaseBuilds, I would like to talk about a project.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            Start on WhatsApp
          </a>
          {link && (
            <a className="more" href={link[1]}>
              {link[0]}
            </a>
          )}
        </div>
        <ul className="ways">
          {ways.map(([href, title, text, icon]) => (
            <li key={title}>
              <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <i>{icon}</i>
                <span>
                  <b>{title}</b>
                  {text}
                </span>
                <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
