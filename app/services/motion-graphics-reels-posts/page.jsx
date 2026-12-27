import HomeDemos from '@/app/components/home/v2/HomeDemos'
import { Contact, Faq, Icon, Pic, Steps } from '@/app/components/home/v2/sections'
import Demos from '@/app/components/inner/Demos'
import { Hero, Other, Panelled, Seg, TableSec, Ticks, Wa } from '@/app/components/inner/parts'
import { FAQS, OCCASIONS, REELS, SLUG, VIDEOS } from './data'

const ASK = 'Hi EaseBuilds, I would like videos or posts for my business.'

function Player() {
  return (
    <div className="tv">
      <div className="tvl" data-glide data-panels="reel" role="group" aria-label="Kind of video">
        {VIDEOS.map(([name, text], i) => (
          <button type="button" key={name} aria-pressed={!i}>
            <b>{name}</b>
            <span>{text}</span>
          </button>
        ))}
      </div>
      <div className="device tvp">
        <div className="stack" id="reel">
          {VIDEOS.map(([name, , file, poster], i) => (
            <div className={`pn${i ? '' : ' on'}`} key={name} inert={i > 0}>
              <video
                src={`/images/home/${file}.mp4`}
                poster={i ? undefined : `/images/home/${poster}.avif`}
                data-poster={`/images/home/${poster}.avif`}
                width={432}
                height={768}
                muted
                loop
                playsInline
                preload="none"
                aria-label={`${name}, silent sample`}
              />
            </div>
          ))}
        </div>
        <button type="button" className="pp" id="pp" aria-label="Play">
          <Icon d="M8 5v14l11-7z" />
        </button>
      </div>
    </div>
  )
}

function Posters() {
  return (
    <section className="psec scr">
      <div className="wrap two">
        <div className="head">
          <h2>
            From a plain photo to <em>a finished poster</em>
          </h2>
          <p>
            Drag the line across. The same picture, before and after we add the words, the offer and the brand. Every poster
            can also be made tall, for stories and WhatsApp status.
          </p>
          <Seg name="pz" label="Sample poster" options={['Diwali poster', 'Offer poster']} />
        </div>
        <div className="act">
          <div className="go">
            <Wa light={false} msg="Hi EaseBuilds, I would like posters for my business.">
              Ask about posters
            </Wa>
          </div>
        </div>
        <div className="vis duo">
          <div className="cmp" id="pcmp">
            <div className="cmpv">
              <Pic name="post2" w={588} h={735} alt="Finished sample poster" id="paf" />
              <Pic name="post2-raw" w={588} h={735} alt="The photo it was made from" id="pbe" />
              <span className="tag l">Photo</span>
              <span className="tag r">Poster</span>
              <span className="knob" aria-hidden="true">
                <Icon d="m9 6-5 6 5 6M15 6l5 6-5 6" />
              </span>
              <input
                type="range"
                min="0"
                max="100"
                defaultValue="50"
                id="pcr"
                aria-label="Slide between the photo and the finished poster"
              />
            </div>
          </div>
          <figure>
            <Pic name="post3" w={432} h={768} alt="Sample coffee offer made in the tall story size" />
            <figcaption>Story size</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

function Maker() {
  const [, small, big, line, photo] = OCCASIONS[0]
  return (
    <section className="mkr blue scr" id="try">
      <div className="wrap two">
        <div className="head">
          <h2>
            Try a poster with <em>your shop name</em>
          </h2>
          <div className="mkf">
            <label htmlFor="mkn">Your shop or business name</label>
            <input type="text" id="mkn" maxLength={24} placeholder="Sharma Sweets" autoComplete="organization" />
            <span id="mko">Occasion</span>
            <div className="chips" data-glide role="group" aria-labelledby="mko" id="mkoc">
              {OCCASIONS.map(([n], i) => (
                <button type="button" key={n} aria-pressed={!i}>
                  {n}
                </button>
              ))}
            </div>
            <div className="mk2">
              <Seg name="mks" label="Style" options={['Photo', 'Blue', 'White', 'Dark']} />
              <Seg name="mkz" label="Size" options={['Post', 'Story']} />
            </div>
          </div>
        </div>
        <div className="act">
          <div className="go">
            <Wa msg={ASK} id="mkw">
              Send this idea on WhatsApp
            </Wa>
          </div>
          <p className="cap l">A quick sample. Yours is designed around your own photos and brand.</p>
        </div>
        <div className="vis mkv">
          <div
            className="pst"
            id="pst"
            data-k="3"
            data-o="0"
            data-l="0"
            style={{ '--ph': `url(/images/home/${photo}.avif)` }}
            aria-live="polite"
          >
            <svg className="art" viewBox="0 0 400 400" aria-hidden="true">
              <circle cx="200" cy="200" r="196" />
              <circle cx="200" cy="200" r="150" />
              <circle cx="200" cy="200" r="104" />
            </svg>
            <p className="pn1" id="pname">
              Sharma Sweets
            </p>
            <div id="pmid">
              <small id="psm">{small}</small>
              <strong id="pbig">{big}</strong>
              <span id="pln">{line}</span>
            </div>
            <p className="pn2">Message us on WhatsApp</p>
          </div>
        </div>
      </div>
    </section>
  )
}

const ORDER = [
  {
    label: 'Motion graphics',
    price: 'from ₹2,999',
    text: 'Moving text, shapes, characters and product shots that explain what you do or sell. Made on a computer, so nothing has to be filmed.',
    list: ['Promo videos for a shop, service or app', 'Explainers with a character', 'Logo and text animation', 'Tall, square or wide'],
  },
  {
    label: 'Reel editing',
    price: 'from ₹399',
    text: 'You film on your phone, and the clips become a finished reel. Editing is done by our partner, Best Edits.',
    list: ['Reels of up to 60 seconds', 'Cuts, captions and music', 'First cut in 48 to 72 hours'],
    link: ['See reel samples and prices', REELS],
  },
  {
    label: 'Posts and posters',
    price: 'from ₹999 a month',
    text: 'Designed around your logo and colours, so your page looks like one business and not ten.',
    list: ['Festival posters', 'Menu and price posters', 'Sale and offer posters', 'Post and story sizes'],
  },
]

export default function VideosAndPosts() {
  return (
    <HomeDemos>
      <Demos page="videos">
        <Hero
          title={
            <>
              Motion Graphics, Reels and Post Design <em>in Patiala</em>
            </>
          }
          sub="Videos from ₹2,999. Reels from ₹399. Posts from ₹999 a month."
          text={
            <>
              Short videos and posters that <b>show people what you sell</b>, ready for Instagram, YouTube and WhatsApp status.
              Everything playing here was made in-house.
            </>
          }
          cta="Ask about videos"
          msg={ASK}
          more={['Try a poster', '#try']}
        >
          <Player />
        </Hero>
        <TableSec
          id="prices"
          title={
            <>
              Video and poster <em>price list</em>
            </>
          }
          intro="You get one fixed price before we start."
          head={['What', 'Price', 'What you get']}
          rows={[
            ['Motion graphics video', 'from ₹2,999 a video', 'A promo, an explainer, a character or moving text. Nothing has to be filmed.'],
            [
              'Reel editing',
              'from ₹399 a reel',
              'One reel of up to 60 seconds with cuts, captions and music. First cut in 48 to 72 hours, by our partner Best Edits.',
            ],
            [
              'Posts and posters',
              'from ₹999 a month',
              'Festival, offer and menu posters in post and story sizes. We agree how many a month first.',
            ],
          ]}
          note="A longer video, a drawn character or more scenes cost more than the starting price."
        />
        <Posters />
        <Maker />
        <Panelled
          id="order"
          plain
          className="proc wh"
          title={
            <>
              What you can <em>order</em>
            </>
          }
          tabs={ORDER.map((o) => ({
            label: o.label,
            node: (
              <>
                <div>
                  <h3>{o.label}</h3>
                  <p className="dur">{o.price}</p>
                  <p>{o.text}</p>
                  {o.link && (
                    <a className="more" href={o.link[1]} target="_blank" rel="noopener noreferrer">
                      {o.link[0]}
                    </a>
                  )}
                </div>
                <Ticks items={o.list} />
              </>
            ),
          }))}
        />
        <Steps
          title={
            <>
              From your idea to <em>a finished video</em>
            </>
          }
          steps={[
            ['step-chat', 'Tell us', 'What you sell, and what you want people to do.'],
            ['ic-gear', 'Agree the look', 'You approve the words and the style first.'],
            ['ic-play', 'We make it', 'You see it, and we make the changes you ask for.'],
            ['step-globe', 'Post it', 'You get the files in the sizes you need.'],
          ]}
        />
        <Faq
          faqs={FAQS}
          title={
            <>
              Video and post <em>prices, answered</em>
            </>
          }
        />
        <Other not={`/services/${SLUG}`} />
        <Contact
          title={
            <>
              Show people <em>what you sell</em>
            </>
          }
          text="Send us your logo and a line about your business. You get a fixed price back."
          link={['Full pricing', '/pricing']}
        />
      </Demos>
    </HomeDemos>
  )
}
