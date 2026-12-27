// A plain-text guide to the site for AI assistants. Articles come from the blog
// data, so a new post appears here by itself.
import { getAllPosts } from '@/lib/blogData'

export const dynamic = 'force-static'

const S = 'https://easebuilds.in'

export function GET() {
  const text = `# EaseBuilds

> Web studio in Patiala, Punjab, India, run by developer Nitin. Websites, WhatsApp and Telegram bots, automation, SEO, videos and posters for small businesses. Talks in English, Hindi and Punjabi.

- A landing page starts at ₹2,999, with the first year of domain and hosting included. Larger work gets one fixed quote.
- Payment is half to start and half on delivery. 30 days of free support after launch.
- 15 projects shipped: 5 client websites and 10 automation systems.

## Services

- [Website design](${S}/services/custom-website-design): business websites, landing pages and online stores
- [SEO services](${S}/services/seo-services): Google Business Profile, local SEO and technical SEO in Patiala and Punjab
- [Business automation](${S}/services/business-automation): WhatsApp and Telegram bots, reminders and reports
- [EaseBot](${S}/services/lead-management): records enquiries and prepares WhatsApp follow-ups, from ₹1,199 a month
- [Videos and posts](${S}/services/motion-graphics-reels-posts): motion graphics from ₹2,999, reels from ₹399, posts from ₹999 a month

## About

- [Pricing](${S}/pricing)
- [Work](${S}/portfolio)
- [Melbourne case study](${S}/portfolio/best-cleaning-and-painting-melbourne)
- [About](${S}/about)
- [Contact](${S}/contact)

## Articles

${getAllPosts()
  .map((p) => `- [${p.title}](${S}/blog/${p.slug}): ${p.metaDescription}`)
  .join('\n')}
`
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
