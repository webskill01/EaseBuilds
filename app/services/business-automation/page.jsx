import HomeDemos from '@/app/components/home/v2/HomeDemos'
import { Contact, Faq } from '@/app/components/home/v2/sections'
import Demos from '@/app/components/inner/Demos'
import { Hero, Other, Process, Reasons, Seg, Tick, Wa } from '@/app/components/inner/parts'
import QuoteForm from '@/app/components/QuoteForm'
import { BUILDS, FAQS, PROCESS, PROOF, QUOTE_INTRO, STEPS, WHATSAPP, WHY } from './data'
import { FLOWS } from './flows'

function Flow() {
  return (
    <div className="flow" id="flow">
      <Seg name="fsel" label="Example" options={FLOWS.map((f) => f.name)} />
      <ol>
        {FLOWS[0].steps.map(([title, text], i) => (
          <li key={i}>
            <i>
              <b>{i + 1}</b>
              <Tick />
            </i>
            <span>
              <strong>{title}</strong>
              <small>{text}</small>
            </span>
          </li>
        ))}
        <em aria-hidden="true" id="fbar" />
      </ol>
      <button type="button" className="b" id="frun">
        Run it
      </button>
    </div>
  )
}

const PICS = ['step-chat', 'ic-dash', 'ic-web', 'step-globe', 'ic-bot', 'ic-gear']

function Hours() {
  return (
    <section className="hrs blue scr">
      <div className="wrap two">
        <div className="head">
          <h2>
            The work nobody scheduled, that <em>somebody still does</em>
          </h2>
          <p>
            Nobody planned to spend six hours a week copying names into a sheet, chasing who paid, and rebuilding the same report.
            It accumulated. It does not show up as a cost because it never gets invoiced —{' '}
            <b>it shows up as the enquiry nobody called back.</b>
          </p>
        </div>
        <div className="act">
          <div className="go">
            <Wa id="hsend" msg="Hi EaseBuilds, I would like to automate some manual work.">
              Ask what can be automated
            </Wa>
          </div>
        </div>
        <div className="vis est" id="hest">
          <div className="row">
            <label htmlFor="hr">Hours spent by hand, every week</label>
            <output id="hout" htmlFor="hr">
              6 hours
            </output>
            <input type="range" id="hr" min="1" max="40" defaultValue="6" />
          </div>
          <div className="days" id="hdays" aria-hidden="true">
            {Array.from({ length: 260 }, (_, i) => (
              <i key={i} className={i < 39 ? 'on' : ''} />
            ))}
          </div>
          <div className="res" aria-live="polite">
            <div>
              <span>In a year</span>
              <b id="hyear">312 hours</b>
            </div>
            <div>
              <span>That is</span>
              <b id="hday">39 working days</b>
            </div>
            <p>Counted as 8-hour days over 52 weeks. Each square is one working day.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Seats() {
  return (
    <section className="seat blue scr">
      <div className="wrap two">
        <div className="head">
          <h2>
            What makes this different <em>from a subscription</em>
          </h2>
          <div className="chips" data-glide data-panels="ystack" role="group" aria-label="Reasons">
            {['Not a reseller', 'No per-person fee', 'Your data', 'One person'].map((x, i) => (
              <button type="button" key={x} aria-pressed={i === 0}>
                {x}
              </button>
            ))}
          </div>
          <div className="stack" id="ystack">
            {WHY.map((w, i) => (
              <div className={`pn${i ? '' : ' on'}`} key={w.title} inert={i > 0}>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="vis est" id="sest">
          <div className="row">
            <label htmlFor="sr">People on your team</label>
            <output id="sout" htmlFor="sr">
              5 people
            </output>
            <input type="range" id="sr" min="1" max="20" defaultValue="5" />
          </div>
          <div className="cmpb">
            <span>Charged per person</span>
            <b id="sper">5 payments a month</b>
            <div id="scoins" aria-hidden="true">
              {Array.from({ length: 20 }, (_, i) => (
                <i key={i} className={i < 5 ? 'on' : ''}>
                  ₹
                </i>
              ))}
            </div>
          </div>
          <div className="cmpb us">
            <span>Built by us</span>
            <b>1 figure for the whole team</b>
            <div aria-hidden="true">
              <i className="on">₹</i>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const SHORT = ['Map it', 'Fixed quote', 'We build', 'You own it']

export default function BusinessAutomation() {
  return (
    <HomeDemos>
      <Demos page="auto">
        <Hero
          title={
            <>
              Business Automation for <em>Small Businesses</em>
            </>
          }
          sub="Stop doing by hand what your business could do by itself."
          text={
            <>
              The copying between sheets, the follow-ups nobody remembers, the reminder that only goes out when someone thinks of
              it. <b>We build the system that does it</b> — reached through WhatsApp, Telegram, or your own web panel.
            </>
          }
          cta="Get a Quote"
          msg={QUOTE_INTRO}
          more={['Answer five questions', '#quote']}
        >
          <Flow />
        </Hero>
        <Reasons
          id="b"
          title={
            <>
              Six things that <em>usually pay for themselves</em>
            </>
          }
          intro="Most jobs are a mix of these, shaped to how you already work."
          items={BUILDS.map((b, i) => ({
            title: b.title,
            description: b.body,
            image: `/images/home/${PICS[i]}.avif`,
            link: b.href && [b.linkText, b.href],
          }))}
        />
        <Hours />
        <Process
          title={
            <>
              Four steps, and you know the price <em>at step two</em>
            </>
          }
          steps={PROCESS.map((p, i) => ({ title: p.title, short: SHORT[i], description: p.body }))}
        />
        <Reasons
          id="r"
          title={
            <>
              Running systems, <em>not a slide deck</em>
            </>
          }
          intro="We are early in selling this, so here is exactly what exists and who uses it."
          items={PROOF.map((p, i) => ({
            title: p.title,
            description: p.body,
            image: ['/images/home/ic-bot.avif', '/images/home/pariksha-d.avif', '/images/home/ic-gear.avif'][i],
            imageAlt: i === 1 ? 'Pariksha, our exam paper platform' : undefined,
            link: p.href && [p.linkText, p.href],
          }))}
        />
        <Seats />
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
              Five questions and <em>we can price it</em>
            </h2>
            <p className="intro">Tell us what you do by hand. WhatsApp opens with your answers filled in — you just hit send.</p>
            <QuoteForm steps={STEPS} intro={QUOTE_INTRO} whatsapp={WHATSAPP} title="EaseBuilds" />
          </div>
        </section>
        <Other not="/services/business-automation" />
        <Contact
          title={
            <>
              Already know <em>what you want automated?</em>
            </>
          }
          text="Send us one line about it. If it is not worth automating, we will tell you that too."
          link={['See EaseBot — from ₹1,199/mo', '/services/lead-management']}
        />
      </Demos>
    </HomeDemos>
  )
}
