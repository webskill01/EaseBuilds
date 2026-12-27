import HomeDemos from '@/app/components/home/v2/HomeDemos'
import Demos from './Demos'
import { Tick } from './parts'
import '@/app/blog/blog.css'

export const List = ({ items }) => (
  <ul>
    {items.map((x) => (
      <li key={x}>{x}</li>
    ))}
  </ul>
)

// Privacy and Terms: same reading layout as an article.
// points: [title, text]. parts: [id, short name for the contents list, node].
export default function Legal({ title, text, dates, points, parts, ask }) {
  const toc = (
    <nav className="toc" aria-label="On this page">
      {[...parts, ['contact', 'Contact']].map(([id, name]) => (
        <a key={id} href={`#${id}`}>
          {name}
        </a>
      ))}
    </nav>
  )
  return (
    <HomeDemos>
      <Demos page="post">
        <section className="hero blue ahead">
          <div className="wrap">
            <div>
              <h1>{title}</h1>
              <p className="by">
                {text}
                <span>{dates}</span>
              </p>
            </div>
            <ul className="glass pts">
              {points.map(([name, line]) => (
                <li key={name}>
                  <Tick />
                  <span>
                    <b>{name}</b>
                    {line}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="abody">
          <div className="wrap">
            <aside>
              <div>
                <h2>On this page</h2>
                {toc}
              </div>
            </aside>
            <article>
              <details className="tocm">
                <summary>On this page</summary>
                {toc}
              </details>
              <div className="bc">
                {parts.map(([id, , node]) => (
                  <section id={id} key={id}>
                    {node}
                  </section>
                ))}
                <section id="contact">
                  <div className="cta">
                    <h2>{ask[0]}</h2>
                    <p>{ask[1]}</p>
                    <div className="two2">
                      <a className="b" href="mailto:nitin@easebuilds.in">
                        Email us
                      </a>
                      <a className="b" href="tel:+916283380110">
                        Call us
                      </a>
                    </div>
                  </div>
                  {ask[2] && <p className="law">{ask[2]}</p>}
                </section>
              </div>
            </article>
          </div>
        </section>
      </Demos>
    </HomeDemos>
  )
}
