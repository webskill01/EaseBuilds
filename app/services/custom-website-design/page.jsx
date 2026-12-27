import Link from 'next/link'
import HomeDemos from '@/app/components/home/v2/HomeDemos'
import { Contact, Faq, Icon, Pic, Work } from '@/app/components/home/v2/sections'
import { services } from '@/lib/servicesData'
import { waLink } from '@/lib/wa'
import DesignDemos from './DesignDemos'
import '@/app/components/home/v2/home.css'
import './design.css'

const S = services.customWebsiteDesign
const Tick = () => <Icon d="m5 12.500 4.500 4.500L19 7.500" />

function Seg({ name, label, options, on = 0 }) {
  return (
    <div className="seg" data-glide role="group" aria-label={label} id={name}>
      {options.map((o, i) => (
        <button type="button" key={o} aria-pressed={i === on} data-i={i}>
          {o}
        </button>
      ))}
    </div>
  )
}

// The plan drawn over the finished site. Boxes sit exactly on the real layout.
function Sketch() {
  return (
    <svg className="sketch" viewBox="0 0 1000 663" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <rect width="1000" height="663" fill="#eef4ff" />
      <g className="grid">
        {Array.from({ length: 19 }, (_, i) => (
          <path key={i} d={`M${(i + 1) * 50} 0V663`} />
        ))}
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M0 ${(i + 1) * 50}H1000`} />
        ))}
      </g>
      <g className="box">
        <circle cx="47" cy="25" r="21" />
        <path d="M359 25h30M414 25h44M483 25h37M545 25h31M601 25h40" />
        <rect x="769" y="11" width="90" height="28" rx="14" />
        <rect x="869" y="11" width="106" height="28" rx="14" />
        <rect x="418" y="42" width="318" height="522" rx="10" />
        <path d="m418 42 318 522M736 42 418 564" className="thin" />
        <rect x="25" y="146" width="336" height="24" rx="12" />
        <rect x="25" y="383" width="168" height="43" rx="12" className="fill" />
        <rect x="203" y="383" width="214" height="43" rx="12" />
        <path d="M25 458h525M46 486h104M190 486h62M293 486h130M46 511h100" />
        <rect x="750" y="158" width="224" height="122" rx="12" />
        <rect x="708" y="296" width="141" height="62" rx="12" />
        <rect x="831" y="371" width="137" height="62" rx="12" />
        <path d="M768 212h172M768 230h120M768 254h150" />
      </g>
      <g className="bars">
        <rect x="25" y="194" width="106" height="36" rx="6" />
        <rect x="25" y="240" width="444" height="40" rx="6" />
        <rect x="25" y="292" width="300" height="28" rx="6" />
        <rect x="25" y="340" width="232" height="13" rx="6" />
      </g>
      <g className="note">
        <text x="577" y="310" textAnchor="middle">
          Photo of the work
        </text>
        <text x="109" y="411" textAnchor="middle" className="on">
          Main button
        </text>
        <text x="862" y="192" textAnchor="middle">
          Reviews
        </text>
        <text x="38" y="268" className="on">
          Headline: what they do
        </text>
      </g>
    </svg>
  )
}

function Hero() {
  return (
    <section className="hero blue scr">
      <div className="wrap two">
        <div className="head">
          <h1>
            Custom <em>Website Design</em>
          </h1>
          <p className="sub">
            <b>{S.hero.subheadline}.</b>
          </p>
          <p>
            A template is fast and cheap right up to the first thing it will not do. A custom site is{' '}
            <b>designed around what your business actually needs</b>, written in code you own, on a stack that stays fast as you
            add to it. From ₹2,999, with <b>the final figure agreed before any work starts</b>.
          </p>
        </div>
        <div className="act">
          <div className="go">
            <a
              className="b w"
              href={waLink('Hi EaseBuilds, I want a fixed quote for a custom website.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              {S.hero.cta}
            </a>
            <a className="more" href="#cost">
              See what it costs
            </a>
          </div>
        </div>
        <div className="vis">
          <div className="cmp" id="cmp">
            <div className="bar">
              <i />
              <i />
              <i />
              <span>From plan to finished site</span>
            </div>
            <div className="cmpv">
              <Pic
                name="best-d"
                w={1000}
                h={2188}
                eager
                srcSet="/images/home/best-d-s.avif 640w, /images/home/best-d.avif 1000w"
                sizes="(max-width: 799px) 213px, 1000px"
                alt="The finished Best Cleaning & Painting website"
              />
              <Sketch />
              <span className="tag l">The plan</span>
              <span className="tag r">The site</span>
              <span className="knob" aria-hidden="true">
                <Icon d="m9 6-5 6 5 6M15 6l5 6-5 6" />
              </span>
              <input
                type="range"
                min="0"
                max="100"
                defaultValue="50"
                id="cmpr"
                aria-label="Slide between the plan and the finished site"
              />
            </div>
          </div>
          <p className="cap">Drag it. This is a real site we built for a client in Melbourne.</p>
        </div>
      </div>
    </section>
  )
}

function Why() {
  return (
    <section className="why scr">
      <div className="wrap">
        <h2>
          Why Choose <em>Custom Website Design?</em>
        </h2>
        <div className="whyg">
          <div className="wl" id="wl">
            {S.valueProps.map((p, i) => (
              <div className={`wi${i ? '' : ' on'}`} key={p.title} data-src={p.image} data-alt={p.imageAlt}>
                <h3>
                  <button type="button" aria-expanded={!i} aria-controls={`w${i}`}>
                    {p.title}
                    <i />
                  </button>
                </h3>
                <div className="wd" id={`w${i}`}>
                  <div>
                    <p>{p.description}</p>
                    <p className="ben">
                      <Tick />
                      {p.benefit}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="shot">
            <div className="bar">
              <i />
              <i />
              <i />
            </div>
            <div className="shotv">
              {/* eslint-disable-next-line @next/next/no-img-element -- already a sized AVIF */}
              <img
                id="wimg"
                src={S.valueProps[0].image}
                alt={S.valueProps[0].imageAlt}
                width={1000}
                height={2188}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// One control per feature: pick a feature, then change the sample site with it.
const LAB = [
  ['Mobile', <Seg key="s" name="ls" label="Screen" options={['Phone', 'Computer']} />],
  [
    'Colours',
    <div className="sw" role="group" aria-label="Colour" id="lc" key="s">
      {['Blue', 'Green', 'Maroon', 'Charcoal'].map((c, i) => (
        <button type="button" key={c} aria-pressed={!i} aria-label={c} data-i={i} />
      ))}
    </div>,
  ],
  ['Fonts', <Seg key="s" name="lf" label="Font" options={['Modern', 'Classic', 'Strong']} />],
  ['Layouts', <Seg key="s" name="ll" label="Layout" options={['Side by side', 'Centred', 'Photo first']} />],
  [
    'Motion',
    <button type="button" className="b w" id="lm" key="s">
      Play it again
    </button>,
  ],
  ['SEO', <Seg key="s" name="lg" label="View" options={['On Google', 'The page']} />],
]

function Included() {
  return (
    <section className="inc blue scr">
      <div className="wrap two">
        <div className="head">
          <h2>
            What&apos;s <em>included</em>
          </h2>
          <div className="chips" data-glide role="group" aria-label="What is included" id="ichips">
            {LAB.map(([name], i) => (
              <button type="button" key={name} aria-pressed={!i}>
                {name}
              </button>
            ))}
          </div>
          <div className="stack" id="istack">
            {S.features.map((f, i) => (
              <div className={`pn${i ? '' : ' on'}`} key={f.title} inert={i > 0}>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
                <ul className="ticks">
                  {f.included.map((x) => (
                    <li key={x}>
                      <Tick />
                      {x}
                    </li>
                  ))}
                </ul>
                <div className="ctl">
                  <span>Try it</span>
                  {LAB[i][1]}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="vis">
          <div
            className="lab"
            id="lab"
            data-s="d"
            data-l="0"
            data-f="0"
            role="img"
            aria-label="Sample website that changes with your choices"
          >
            <div className="lfr">
              <div className="bar">
                <i />
                <i />
                <i />
                <span>yourbusiness.in</span>
              </div>
              <div className="lsite">
                <div className="lnav">
                  <b>Your Business</b>
                  <s />
                  <s />
                  <s />
                  <u>Call</u>
                </div>
                <div className="lhero">
                  <div className="lt">
                    <strong>Say what you do in one line</strong>
                    <span>Then one sentence on why people pick you.</span>
                    <u>Book now</u>
                  </div>
                  <Pic name="salon" w={640} h={480} className="lph" />
                </div>
                <div className="lcards">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="lgo">
                <div className="lq">
                  <Icon d="m16.5 16.5 4.5 4.5">
                    <circle cx="11" cy="11" r="7" />
                  </Icon>
                  what you sell, in your city
                </div>
                <small>yourbusiness.in</small>
                <b>Your Business | What you sell in your city</b>
                <span>A clear line that answers the search, so people know they have found the right place.</span>
                <s />
                <s />
                <s />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const DAYS = [1.5, 2.5, 4.5, 7, 1.5]

function Process() {
  return (
    <section className="proc scr">
      <div className="wrap">
        <div className="top">
          <h2>
            How the <em>work runs</em>
          </h2>
          <p>
            Step-by-step journey from start to finish. <b>A wider step takes longer.</b>
          </p>
        </div>
        <div className="pbox">
          <div className="track" data-glide role="tablist" aria-label="Steps" id="track">
            {S.process.map((p, i) => (
              <button
                type="button"
                role="tab"
                key={p.title}
                aria-selected={!i}
                aria-controls={`p${i}`}
                id={`pt${i}`}
                style={{ flexGrow: DAYS[i] }}
              >
                <b>{p.step}</b>
                <span>{p.duration}</span>
              </button>
            ))}
          </div>
          <div className="stack" id="pstack">
            {S.process.map((p, i) => (
              <div
                className={`pn${i ? '' : ' on'}`}
                key={p.title}
                role="tabpanel"
                aria-labelledby={`pt${i}`}
                id={`p${i}`}
                inert={i > 0}
              >
                <div>
                  <h3>{p.title}</h3>
                  <p className="dur">{p.duration}</p>
                  <p>{p.description}</p>
                </div>
                <ul className="ticks">
                  {p.deliverables.map((x) => (
                    <li key={x}>
                      <Tick />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Cost() {
  return (
    <section className="cost blue scr" id="cost">
      <div className="wrap two">
        <div className="head">
          <h2>
            What custom website design <em>costs</em>
          </h2>
          <p>
            Websites start at <b>₹2,999</b>. What moves the number is <b>how many pages you need</b>, whether anything has to
            connect to a system you already use, and how much of the content exists. Tell me what you are trying to do and you
            will get a real figure, not a package.
          </p>
        </div>
        <div className="act">
          <div className="go">
            <Link className="more" href="/pricing">
              How pricing works
            </Link>
          </div>
        </div>
        <form className="vis est" id="est">
          <div className="row">
            <label htmlFor="epages">Pages</label>
            <output id="eout" htmlFor="epages">
              1 page
            </output>
            <input type="range" id="epages" min="1" max="20" defaultValue="1" />
          </div>
          <div className="row">
            <span>Connects to a system you use</span>
            <Seg name="esys" label="Connects to a system you use" options={['No', 'Yes']} />
          </div>
          <div className="row">
            <span>Photos and text</span>
            <Seg name="econ" label="Photos and text" options={['Ready', 'Some', 'Not yet']} />
          </div>
          <div className="res" aria-live="polite">
            <div>
              <span>Price</span>
              <b id="eprice">₹2,999</b>
            </div>
            <div>
              <span>Time</span>
              <b id="etime">About a week</b>
            </div>
            <p id="enote">A landing page, with first-year domain and hosting included.</p>
          </div>
          <a
            className="b"
            id="esend"
            href={waLink('Hi EaseBuilds, I want a price for custom website design.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get a price on WhatsApp
          </a>
        </form>
      </div>
    </section>
  )
}

const OTHER = [
  ['ic-search', 'SEO Services', '/services/seo-services', 'Get found on Google and Maps when people nearby search.'],
  ['ic-gear', 'Business Automation', '/services/business-automation', 'Reminders, follow-ups and reports that run themselves.'],
  ['ic-bot', 'Lead Management (EaseBot)', '/services/lead-management', 'Every enquiry recorded, every follow-up remembered.'],
]

function Other() {
  return (
    <section className="oth">
      <div className="wrap">
        <h2>
          Other <em>Services</em>
        </h2>
        <ul>
          {OTHER.map(([icon, name, href, text]) => (
            <li key={href}>
              <Link href={href}>
                <Pic name={icon} w={360} h={360} />
                <span>
                  <b>{name}</b>
                  {text}
                </span>
                <Icon d="m9 5 7 7-7 7" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function WebsiteDesign() {
  return (
    <HomeDemos>
      <DesignDemos>
        <div className="inner">
          <Hero />
          <Why />
          <Included />
          <Work />
          <Process />
          <Cost />
          <Faq
            faqs={S.faqs}
            title={
              <>
                Frequently Asked <em>Questions</em>
              </>
            }
          />
          <Other />
          <Contact />
        </div>
      </DesignDemos>
    </HomeDemos>
  )
}
