import { Icon, Pic } from '@/app/components/home/v2/sections'
import { waLink } from '@/lib/wa'
import '@/app/components/home/v2/home.css'
import './inner.css'

// Server-rendered building blocks for every page after the homepage.
export const Tick = () => <Icon d="m5 12.500 4.500 4.500L19 7.500" />
export const Glass = () => (
  <Icon d="m16.5 16.5 4.5 4.5">
    <circle cx="11" cy="11" r="7" />
  </Icon>
)
export const Dots = ({ children }) => (
  <div className="bar">
    <i />
    <i />
    <i />
    {children && <span>{children}</span>}
  </div>
)
export const Ticks = ({ items }) => (
  <ul className="ticks">
    {items.map((x) => (
      <li key={x}>
        <Tick />
        {x}
      </li>
    ))}
  </ul>
)

export function Wa({ msg, children, light = true, id }) {
  return (
    <a className={light ? 'b w' : 'b'} id={id} href={waLink(msg)} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

export function Seg({ name, label, options, on = 0, ...rest }) {
  return (
    <div className="seg" data-glide role="group" aria-label={label} id={name} {...rest}>
      {options.map((o, i) => (
        <button type="button" key={o} aria-pressed={i === on} data-i={i}>
          {o}
        </button>
      ))}
    </div>
  )
}

// A real website in a frame you can scroll. phone: there is a phone picture too.
export function Site({ img, url, name, phone = true, h = 2188, eager }) {
  return (
    <div className="sitev" data-img={img}>
      {phone && <Seg label="Screen size" options={['Computer', 'Phone']} data-view="" />}
      <div className="frame">
        <div className="bar">{url}</div>
        <div className="scroll" tabIndex={0} role="region" aria-label={`${name} website, scrollable`} data-lenis-prevent="">
          <Pic
            name={`${img}-d`}
            w={1000}
            h={h}
            alt={`${name} website`}
            {...(eager && {
              eager: true,
              srcSet: `/images/home/${img}-d-s.avif 640w, /images/home/${img}-d.avif 1000w`,
              sizes: '(max-width: 799px) 213px, 1000px',
            })}
          />
        </div>
      </div>
    </div>
  )
}

export function Hero({ title, sub, text, cta, msg, more, children, note }) {
  return (
    <section className="hero blue scr">
      <div className="wrap two">
        <div className="head">
          <h1>{title}</h1>
          <p className="sub">
            <b>{sub}</b>
          </p>
          <p>{text}</p>
        </div>
        <div className="act">
          <div className="go">
            <Wa msg={msg}>{cta}</Wa>
            {more && (
              <a className="more" href={more[1]}>
                {more[0]}
              </a>
            )}
          </div>
          {note && <p className="cap l">{note}</p>}
        </div>
        <div className="vis">{children}</div>
      </div>
    </section>
  )
}

// items: { title, description, benefit?, image?, imageAlt?, link? }
export function Reasons({ id, title, intro, items, bar, visual, className = 'why' }) {
  const first = items[0]
  return (
    <section className={`${className} scr`}>
      <div className="wrap">
        <h2>{title}</h2>
        {intro && <p className="intro">{intro}</p>}
        <div className="whyg">
          <div className="wl">
            {items.map((p, i) => (
              <div className={`wi${i ? '' : ' on'}`} key={p.title} data-src={p.image} data-alt={p.imageAlt}>
                <h3>
                  <button type="button" aria-expanded={!i} aria-controls={`${id}${i}`}>
                    {p.title}
                    <i />
                  </button>
                </h3>
                <div className="wd" id={`${id}${i}`}>
                  <div>
                    <p>{p.description}</p>
                    {p.benefit && (
                      <p className="ben">
                        <Tick />
                        {p.benefit}
                      </p>
                    )}
                    {p.link && (
                      <p className="ben">
                        <a href={p.link[1]}>{p.link[0]}</a>
                      </p>
                    )}
                    {!p.benefit && !p.link && <p className="room" />}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="shot">
            {bar !== false && <Dots />}
            {visual ? (
              <div className="shotv dr">
                <div className="stack">
                  {visual.map((v, i) => (
                    <div className={`pn${i ? '' : ' on'}`} key={items[i].title} aria-hidden="true">
                      {v}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className={`shotv${first.imageAlt ? '' : ' ico'}`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- already a sized AVIF */}
                <img src={first.image} alt={first.imageAlt || ''} width={1000} height={625} loading="lazy" decoding="async" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// tabs: { label, sub?, grow?, node }. A bar of buttons over a stack of panels.
export function Panelled({ id, title, intro, tabs, plain, className = 'proc' }) {
  return (
    <section className={`${className} scr`}>
      <div className="wrap">
        <div className="top">
          <h2>{title}</h2>
          {intro && <p>{intro}</p>}
        </div>
        <div className="pbox">
          <div className={`track${plain ? ' plain' : ''}`} data-glide data-panels={id} role="tablist" aria-label="Choose a part">
            {tabs.map((t, i) => (
              <button
                type="button"
                role="tab"
                key={t.label}
                aria-selected={!i}
                aria-controls={`${id}${i}`}
                id={`${id}t${i}`}
                tabIndex={i ? -1 : 0}
                style={{ flexGrow: t.grow || 1 }}
              >
                <b>{plain ? t.label : i + 1}</b>
                {!plain && <span>{t.label}</span>}
              </button>
            ))}
          </div>
          <div className="stack" id={id}>
            {tabs.map((t, i) => (
              <div
                className={`pn${i ? '' : ' on'}`}
                key={t.label}
                role="tabpanel"
                aria-labelledby={`${id}t${i}`}
                id={`${id}${i}`}
                inert={i > 0}
              >
                {t.node}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// steps: { title, duration?, short?, description, deliverables?, grow? }
export function Process({ id = 'pstack', steps, ...rest }) {
  return (
    <Panelled
      id={id}
      {...rest}
      tabs={steps.map((p) => ({
        label: p.short || p.duration,
        grow: p.grow,
        node: (
          <>
            <div>
              <h3>{p.title}</h3>
              {p.duration && <p className="dur">{p.duration}</p>}
              <p>{p.description}</p>
            </div>
            {p.deliverables && <Ticks items={p.deliverables} />}
          </>
        ),
      }))}
    />
  )
}

// A real <table>, so search engines can read it as one. On phones each row becomes a card.
export function TableSec({ title, intro, head, rows, note, id }) {
  return (
    <section className="ptab" id={id}>
      <div className="wrap">
        <h2>{title}</h2>
        {intro && <p className="intro">{intro}</p>}
        <table>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]}>
                <th scope="row">{r[0]}</th>
                {r.slice(1).map((c, i) => (
                  <td key={head[i + 1]} data-l={head[i + 1]}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {note && <p className="tn">{note}</p>}
      </div>
    </section>
  )
}

export function Band({ title, children }) {
  return (
    <section className="band">
      <div className="wrap">
        <h2>{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  )
}

const ALL = [
  ['ic-web', 'Custom Website Design', '/services/custom-website-design', 'Built from scratch, so it is yours to change later.'],
  ['ic-search', 'SEO Services', '/services/seo-services', 'Get found on Google and Maps when people nearby search.'],
  ['ic-gear', 'Business Automation', '/services/business-automation', 'Reminders, follow-ups and reports that run themselves.'],
  ['ic-bot', 'Lead Management (EaseBot)', '/services/lead-management', 'Every enquiry recorded, every follow-up remembered.'],
  ['ic-play', 'Videos and Posts', '/services/motion-graphics-reels-posts', 'Motion graphics, reels and posters that show what you sell.'],
]

// items: same shape as ALL. Without it, every service except the current one.
export function Other({ not, title, intro, items = ALL.filter((s) => s[2] !== not) }) {
  return (
    <section className="oth">
      <div className="wrap">
        <h2>
          {title || (
            <>
              Other <em>Services</em>
            </>
          )}
        </h2>
        {intro && <p className="intro">{intro}</p>}
        <ul>
          {items.map(([icon, name, href, text]) => (
            <li key={name}>
              <a href={href}>
                <Pic name={icon} w={360} h={360} />
                <span>
                  <b>{name}</b>
                  {text}
                </span>
                <Icon d="m9 5 7 7-7 7" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
