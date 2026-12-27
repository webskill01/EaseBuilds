// app/sitemap.js
import { blogPosts } from '@/lib/blogData'
import { siteConfig } from '@/lib/seo'

// lastModified appears only where a real edit date exists. It used to be
// computed from build time, which told Google every page changed on every
// deploy. priority/changeFrequency are gone because Google ignores both.
const pages = [
  '',
  '/pricing',
  '/about',
  '/portfolio',
  '/contact',
  '/blog',
  '/services/custom-website-design',
  '/services/seo-services',
  '/services/lead-management',
  '/services/business-automation',
  '/services/motion-graphics-reels-posts',
  '/privacy',
  '/terms',
]

export default function sitemap() {
  return [
    ...pages.map((path) => ({ url: `${siteConfig.url}${path}` })),
    {
      url: `${siteConfig.url}/portfolio/best-cleaning-and-painting-melbourne`,
      lastModified: '2026-09-30',
    },
    ...blogPosts.map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}`,
      lastModified: post.updatedDate,
    })),
  ]
}
