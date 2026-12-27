import HomeDemos from '@/app/components/home/v2/HomeDemos'
import { map } from '@/app/components/home/v2/map'
import { Contact, Faq, Google, Icon } from '@/app/components/home/v2/sections'
import Demos from '@/app/components/inner/Demos'
import { Band, Dots, Glass, Hero, Other, Process, Reasons, Seg, TableSec, Tick, Wa } from '@/app/components/inner/parts'
import { services } from '@/lib/servicesData'

const S = services.seoServices
const Cross = () => <Icon d="M6 6l12 12M18 6 6 18" />

const Row = ({ k, name, you }) => (
  <div className={`rs${you ? ' you' : ''}`} data-k={k}>
    <i />
    <span>
      <b>{name}</b>
      <s />
    </span>
  </div>
)

// How Google lays out a local search. Names are placeholders on purpose.
function Serp() {
  return (
    <>
      <div className="serp" id="serp">
        <Dots>Example search</Dots>
        <div className="lq">
          <Glass />
          dentist in patiala
        </div>
        <div className="pack">
          <p>
            <b>Map pack</b> Most local clicks land here
          </p>
          <div id="pk">
            <Row k="a" name="Clinic one" />
            <Row k="b" name="Clinic two" />
            <Row k="c" name="Clinic three" />
          </div>
        </div>
        <div className="orgs">
          <p>
            <b>Websites</b> Further down the page
          </p>
          <div id="og">
            <Row k="y" name="Your business" you />
            <Row k="d" name="A directory" />
          </div>
        </div>
      </div>
      <Seg name="sst" label="Stage" options={['Today', 'Profile fixed', 'Reviews coming in']} />
      <p className="cap">An example of the page layout. No one can promise a position.</p>
    </>
  )
}

const DRAW = [
  <div className="dw" key="a">
    {['First', 'Second', 'Third'].map((x) => (
      <div className="hot" key={x}>
        <i />
        <b>{x} on the map</b>
      </div>
    ))}
    <div>
      <b>Website result</b>
    </div>
    <div>
      <b>Website result</b>
    </div>
  </div>,
  <div className="dw gr" key="b">
    <b>Your own Search Console</b>
    <svg viewBox="0 0 400 190">
      <path className="g" d="M0 40H400M0 90H400M0 140H400" />
      <path className="a" d="M0 150 60 138 120 142 180 112 240 104 300 70 360 58 400 34V190H0Z" />
      <path className="l" d="M0 150 60 138 120 142 180 112 240 104 300 70 360 58 400 34" />
    </svg>
    <small>Example graph. You keep the logins.</small>
  </div>,
  <div className="dw" key="c">
    {['Speed', 'Schema', 'Crawling', 'Mobile layout'].map((x) => (
      <div className="ok" key={x}>
        <Tick />
        <b>{x}</b>
        <small>Fixed in the code</small>
      </div>
    ))}
  </div>,
  <div className="dw" key="d">
    {['Bought links', 'Doorway pages', 'Keyword stuffing'].map((x) => (
      <div className="no" key={x}>
        <Cross />
        <b>{x}</b>
      </div>
    ))}
    {['Real reviews', 'Pages people need'].map((x) => (
      <div className="ok" key={x}>
        <Tick />
        <b>{x}</b>
      </div>
    ))}
  </div>,
]

// Order matters: the first unticked item is the one we tell them to do first.
const CHECK = [
  'My Google Business Profile is verified',
  'It is in the right category',
  'I have more than 30 Google reviews',
  'Recent photos and posts are on it',
  'My name, address and phone match everywhere',
  'My site opens quickly on a phone',
  'Each service has its own page',
  'I can see my own Search Console',
]

function Check() {
  return (
    <section className="chk blue scr" id="check">
      <div className="wrap two">
        <div className="head">
          <h2>
            What is <em>your business</em> missing?
          </h2>
          <p>
            Tick what you already have. You will see <b>what to fix first</b>, and you can do it yourself or ask us.
          </p>
          <div className="score">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="52" />
              <circle cx="60" cy="60" r="52" pathLength="100" id="ring" />
            </svg>
            <b id="snum">0</b>
            <p aria-live="polite">
              <span>Fix first</span>
              <strong id="sfix">Verify your Google Business Profile</strong>
            </p>
          </div>
        </div>
        <div className="act">
          <div className="go">
            <Wa id="ssend" msg="Hi EaseBuilds, I would like a free SEO audit.">
              Get a Free SEO Audit
            </Wa>
          </div>
        </div>
        <div className="vis clist" id="clist">
          {CHECK.map((x) => (
            <label key={x}>
              <input type="checkbox" />
              <i>
                <Tick />
              </i>
              {x}
            </label>
          ))}
        </div>
      </div>
    </section>
  )
}

const SHORT = ['Local', 'On-page', 'Technical', 'Content', 'Competitors']

export default function SeoServices() {
  return (
    <HomeDemos>
      <Demos page="seo">
        <Hero
          title={
            <>
              SEO Company in <em>Patiala, Punjab</em>
            </>
          }
          sub={`${S.hero.subheadline}.`}
          text={
            <>
              For searches like “web designer in Patiala” or “dentist near me”, Google puts{' '}
              <b>a map pack of three businesses above every organic result</b>. Winning that block is a different job from ranking
              a page. We work on both, and <b>we tell you which one your money should go to first</b>.
            </>
          }
          cta={S.hero.cta}
          msg="Hi EaseBuilds, I would like a free SEO audit."
          more={['Check it yourself', '#check']}
        >
          <Serp />
        </Hero>
        <Reasons
          id="w"
          title={
            <>
              Why Choose <em>SEO Services?</em>
            </>
          }
          items={S.valueProps}
          visual={DRAW}
        />
        <Google map={map} />
        <Process
          id="inc"
          plain
          title={
            <>
              What&apos;s <em>included</em>
            </>
          }
          intro="Every SEO project for businesses in Patiala covers this."
          steps={S.features.map((f, i) => ({
            title: f.title,
            short: SHORT[i],
            description: f.description,
            deliverables: f.included,
          }))}
        />
        <Check />
        <Process
          className="proc wh"
          title={
            <>
              How the <em>work runs</em>
            </>
          }
          intro="Step-by-step journey from start to finish. The first four have an end, the last two keep going."
          steps={S.process}
        />
        <TableSec
          id="choose"
          title={
            <>
              How to choose an <em>SEO company in Patiala</em>
            </>
          }
          intro="Ask every company the same six questions, us included. The answers tell you more than a sales call."
          head={['Ask this', 'A good answer', 'Walk away if']}
          rows={[
            [
              'Can you guarantee the first position?',
              'No. Google decides, and nobody outside Google controls it.',
              'They say yes, or give a date for it.',
            ],
            [
              'Which searches will you work on?',
              'A written list of searches people really make, agreed before you pay.',
              'They say “all your keywords”.',
            ],
            [
              'Who owns the accounts?',
              'You do: Google profile, Search Console and Analytics are in your name.',
              'They keep the logins, or you cannot see them.',
            ],
            [
              'How will you get me more reviews?',
              'A simple way to ask your real customers.',
              'They offer to buy or write reviews. Google can remove them and penalise your profile.',
            ],
            [
              'What will I see each month?',
              'Positions, impressions and enquiries, from your own accounts.',
              'You get a screenshot or a score you cannot check.',
            ],
            [
              'What do I keep if I stop?',
              'Every page, the profile and all the logins.',
              'Pages or links disappear when you leave.',
            ],
          ]}
        />
        <Band
          title={
            <>
              What SEO <em>costs</em>
            </>
          }
        >
          <p>
            SEO here is a <b>monthly retainer</b>, quoted against how many keywords you want to compete for and how much content
            the work needs. If Google reviews are your real gap, we will tell you to spend the money there instead.
          </p>
          <div className="go">
            <Wa light={false} msg="Hi EaseBuilds, I want a price for SEO.">
              Get a price on WhatsApp
            </Wa>
            <a className="more" href="/pricing">
              How pricing works
            </a>
          </div>
        </Band>
        <Faq
          faqs={S.faqs}
          title={
            <>
              Frequently Asked <em>Questions</em>
            </>
          }
        />
        <Other not="/services/seo-services" />
        <Contact />
      </Demos>
    </HomeDemos>
  )
}
