import { GetServerSideProps, GetServerSidePropsContext } from 'next'

import { ENV } from '@/constants'
import { initializeApollo } from '@/configs/apolloClient'
import { GET_ALL_POSTS_SLUG } from '@/services/'
import { BLOG_PATH, ARTICLE_PATH } from '@/constants/pathnames'

type Post = {
  slug: string
  categorySlug: string
}

export default function SiteMap() {}

function generateSiteMap(posts: [Post]) {
  return `<?xml version="1.0" encoding="UTF-8"?>
     <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
       <url>
         <loc>${ENV.PUBLIC_SITE}</loc>
         <changefreq>monthly</changefreq>
         <priority>0.8</priority>
       </url>
       <url>
         <loc>${ENV.PUBLIC_SITE}${BLOG_PATH()}</loc>
         <changefreq>daily</changefreq>
         <priority>0.6</priority>
       </url>
       ${posts
         .map(({ slug, categorySlug }) => {
           return `
         <url>
             <loc>${`${ENV.PUBLIC_SITE}${ARTICLE_PATH(categorySlug, slug)}`}</loc>
             <changefreq>monthly</changefreq>
             <priority>0.6</priority>
         </url>
       `
         })
         .join('')}
     </urlset>
   `
}

export const getServerSideProps: GetServerSideProps = async (ctx: GetServerSidePropsContext) => {
  const client = initializeApollo({})
  const { data } = await client.query({ query: GET_ALL_POSTS_SLUG })
  const posts = data?.posts?.nodes?.map((post: any) => ({
    slug: post.slug,
    categorySlug: post.categories?.nodes?.[0]?.slug
  }))

  const sitemap = generateSiteMap(posts)

  ctx.res.setHeader('Content-Type', 'text/xml')
  // we send the XML to the browser
  ctx.res.write(sitemap)
  ctx.res.end()

  return {
    props: {}
  }
}
