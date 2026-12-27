import HomeDemos from '@/app/components/home/v2/HomeDemos'
import { Contact } from '@/app/components/home/v2/sections'
import Demos from '@/app/components/inner/Demos'
import { Glass, Wa } from '@/app/components/inner/parts'
import { categories, getAllPosts, getPostBySlug } from '@/lib/blogData'
import { template } from '@/lib/blogHtml'
import Cards from './Cards'
import './blog.css'

// button, article, which template, link under it
const READY = [
  ['Fees due', 'fee-reminder-message-for-parents-templates', 'TEMPLATE 1', 'All 18 fee notices and reminders'],
  ['Payment', 'payment-reminder-message-templates-how-to-ask-politely', 'TEMPLATE 1', 'All 16 payment reminders'],
  ['Shop closed', 'whatsapp-message-templates-for-business', 'TEMPLATE 7', 'All 19 WhatsApp messages'],
]

export default function BlogPage() {
  const posts = getAllPosts()
  const used = categories.filter((c) => posts.some((p) => p.category === c))
  return (
    <HomeDemos>
      <Demos page="blog">
        <section className="hero blue scr">
          <div className="wrap two">
            <div className="head">
              <h1>
                Expert Insights for <em>Patiala Businesses</em>
              </h1>
              <p className="sub">
                <b>Practical guides to grow your online presence.</b>
              </p>
              <p>Learn web development, SEO, e-commerce, and digital marketing, and take the messages you can copy and send today.</p>
            </div>
            <div className="act">
              <div className="go">
                <a className="b w" href="#articles">
                  See all {posts.length} articles
                </a>
                <a className="more" href="#need">
                  Ask a question
                </a>
              </div>
            </div>
            <div className="vis">
              <div className="rdy">
                <div className="chips" data-glide data-panels="rdm" role="group" aria-label="Ready messages">
                  {READY.map(([name], i) => (
                    <button type="button" key={name} aria-pressed={!i}>
                      {name}
                    </button>
                  ))}
                </div>
                <div className="stack" id="rdm">
                  {READY.map(([name, slug, label, link], i) => (
                    <div className={`pn tpl${i ? '' : ' on'}`} key={name} inert={i > 0}>
                      <div className="tph">
                        <p>Ready to send</p>
                        <button type="button" className="cp">
                          Copy
                        </button>
                      </div>
                      <p className="tpx" dangerouslySetInnerHTML={{ __html: template(getPostBySlug(slug), label) }} />
                      <a className="more" href={`/blog/${slug}`}>
                        {link}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="arts" id="articles">
          <div className="wrap">
            <div className="top">
              <h2>
                All <em>articles</em>
              </h2>
              <label className="find">
                <Glass />
                <input type="search" id="bq" placeholder="Search the articles" aria-label="Search the articles" maxLength={60} />
              </label>
            </div>
            <div className="chips" data-glide role="group" aria-label="Topic" id="bc">
              {['All', ...used].map((c, i) => (
                <button type="button" key={c} aria-pressed={!i} data-c={i ? c : ''}>
                  {c}
                </button>
              ))}
            </div>
            <p className="cnt" id="bn" role="status">
              {posts.length} articles
            </p>
            <Cards posts={posts} id="bl" big />
            <div className="none" id="b0" hidden>
              <h3>Nothing on that yet</h3>
              <p>Ask me directly and I will answer on WhatsApp.</p>
              <Wa msg="Hi Nitin, I have a question about my website." light={false} id="bask">
                Ask on WhatsApp
              </Wa>
            </div>
          </div>
        </section>
        <Contact />
      </Demos>
    </HomeDemos>
  )
}
