import Image from 'next/image'

export default function Cards({ posts, id, big }) {
  return (
    <ul className="cards" id={id}>
      {posts.map((p, i) => (
        <li
          key={p.id}
          className={big && !i ? 'lead1' : undefined}
          data-c={p.category}
          data-t={`${p.title} ${p.excerpt} ${p.tags.join(' ')} ${p.category}`.toLowerCase()}
        >
          <a href={`/blog/${p.slug}`}>
            <Image src={p.featuredImage} alt={p.imageAlt} width={600} height={400} sizes={big && !i ? '(max-width: 799px) 92vw, 620px' : '(max-width: 799px) 92vw, 380px'} />
            <div>
              <p>
                {p.category} · {p.readingTime} min read
              </p>
              <h3>{p.title}</h3>
              <span>{p.excerpt}</span>
            </div>
          </a>
        </li>
      ))}
    </ul>
  )
}
