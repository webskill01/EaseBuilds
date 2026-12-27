import Image from 'next/image'
import { notFound } from 'next/navigation'
import HomeDemos from '@/app/components/home/v2/HomeDemos'
import { Contact, Faq } from '@/app/components/home/v2/sections'
import Demos from '@/app/components/inner/Demos'
import { Wa } from '@/app/components/inner/parts'
import { getPostBySlug, getRelatedPosts } from '@/lib/blogData'
import { articleHtml, day } from '@/lib/blogHtml'
import Cards from '../Cards'
import '../blog.css'

const Toc = ({ items }) => (
  <nav className="toc" aria-label="In this article">
    {items.map((t) => (
      <a key={t.id} href={`#${t.id}`}>
        {t.title}
      </a>
    ))}
  </nav>
)

export default async function BlogPostPage({ params }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const url = `https://easebuilds.in/blog/${slug}`
  const u = encodeURIComponent(url)
  const related = getRelatedPosts(post.id, 3)

  return (
    <HomeDemos>
      <Demos page="post">
        <section className="hero blue ahead">
          <div className="read" aria-hidden="true" />
          <div className="wrap">
            <div>
              <p className="cat">
                <a href="/blog">{post.category}</a>
              </p>
              <h1>{post.title}</h1>
              <p className="by">
                <b>{post.author.name}</b>, {post.author.role}
                <span>
                  {post.updatedDate !== post.publishedDate && 'Updated '}
                  <time dateTime={post.updatedDate}>{day(post.updatedDate)}</time> · {post.readingTime} min read
                </span>
              </p>
            </div>
            <Image
              src={post.featuredImage}
              alt={post.imageAlt}
              width={900}
              height={600}
              sizes="(max-width: 799px) 92vw, 520px"
              priority
            />
          </div>
        </section>

        <section className="abody">
          <div className="wrap">
            <aside>
              <div>
                <h2>In this article</h2>
                <Toc items={post.tableOfContents} />
                <Wa msg={`Hi Nitin, I read "${post.title}" and have a question.`} light={false}>
                  Ask about this
                </Wa>
              </div>
            </aside>
            <article>
              <details className="tocm">
                <summary>In this article</summary>
                <Toc items={post.tableOfContents} />
              </details>
              {/* our own articles from lib/blogData.js, never visitor text */}
              <div className="bc" dangerouslySetInnerHTML={{ __html: articleHtml(post.content) }} />
              <footer>
                <p>
                  <b>Written by {post.author.name}</b>
                  {post.author.bio}
                </p>
                <div className="shr" role="group" aria-label="Share this article">
                  <span>Share</span>
                  <a href={`https://wa.me/?text=${encodeURIComponent(post.title + ' ')}${u}`} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                  <a href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer">
                    Facebook
                  </a>
                  <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                  <button type="button" className="cl" data-u={url}>
                    Copy link
                  </button>
                </div>
              </footer>
            </article>
          </div>
        </section>

        {/* These questions are also FAQPage data in layout.jsx, so the answers must stay on the page. */}
        {post.faqSchema?.length > 0 && (
          <Faq
            faqs={post.faqSchema}
            title={
              <>
                Frequently <em>asked questions</em>
              </>
            }
          />
        )}

        {related.length > 0 && (
          <section className="arts rel">
            <div className="wrap">
              <div className="top">
                <h2>
                  Related <em>articles</em>
                </h2>
                <a className="more" href="/blog">
                  All articles
                </a>
              </div>
              <Cards posts={related} />
            </div>
          </section>
        )}
        <Contact />
      </Demos>
    </HomeDemos>
  )
}
