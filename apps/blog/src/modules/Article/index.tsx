import { ReactElement } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/router'

import BlogPageBase from '@/components/Layouts/BlogPageBase'
import Breadcrumb from '@/components/Breadcrumb'
import { RelatedArticleCard } from '@/components/Card/RelatedArticleCard'
import { Tag } from '@/components/Tag'
import HTMLRenderer from '@/components/HtmlRenderer'
import SEO from '@/components/SEO'
import { useGetArticle, useGetLatestArticle } from '@/services/'
import { FnbImage } from '@/configs/Images'
import { ARTICLE_PATH, CATEGORY_PATH } from '@/constants/pathnames'
import { RelatedArticleCardSkeleton } from '@/components/Skeletons/RelatedArticleCardSkeleton'

import type { NextPageWithLayout } from '@/types'
import { size } from 'lodash'

const ArticleBlog: NextPageWithLayout = () => {
  const router = useRouter()
  const { article } = router.query
  const { data, loading, error } = useGetArticle({ articleSlug: article })
  const latestArticleQuery = useGetLatestArticle(data?.post?.id)

  if (loading || error) return null

  return (
    <>
      <SEO
        title={data?.post?.title}
        openGraphImage={{
          url: `${process.env.NEXT_PUBLIC_SITE_ASSETS}${data?.post?.featuredImage?.node?.mediaDetails?.file}`,
          width: data?.post?.featuredImage?.node?.mediaDetails?.width,
          height: data?.post?.featuredImage?.node?.mediaDetails?.height,
          alt: data?.post?.title
        }}
        ogType='article'
      />
      <main className='flex flex-col my-4'>
        {data !== undefined && !error && (
          <Breadcrumb
            items={[
              ...data?.post?.categories?.nodes
                ?.map((cat: any) => ({
                  label: cat.name,
                  href: CATEGORY_PATH(cat.slug)
                }))
                ?.reverse(),
              { label: data?.post?.title }
            ]}
          />
        )}
        <section className='grid grid-cols-1 gap-4 py-10 sm:grid-cols-3'>
          <div className='flex flex-col col-span-2 gap-4'>
            <div className='space-y-4'>
              {data?.post?.tags?.nodes?.map((tag: any, idx: number) => (
                <Tag key={idx}>{tag.name}</Tag>
              ))}
              <h1 className='text-3xl font-bold capitalize sm:text-4xl'>{data?.post?.title?.toLowerCase()}</h1>
            </div>
            <Image
              alt='Main Image'
              // src={data?.post?.featuredImage?.node?.mediaDetails?.file || FnbImage}
              src={
                size(data?.post?.featuredImage?.node?.mediaDetails?.file) > 1
                  ? `${process.env.NEXT_PUBLIC_SITE_ASSETS}${data?.post?.featuredImage?.node?.mediaDetails?.file} ` ||
                    FnbImage
                  : FnbImage
              }
              className='rounded-3xl'
              width={data?.post?.featuredImage?.node?.mediaDetails?.width}
              height={data?.post?.featuredImage?.node?.mediaDetails?.height}
            />
            <article>
              <HTMLRenderer className='space-y-4 text-white-50' html={data?.post?.content} />
            </article>
          </div>

          <div className='flex flex-col gap-2 mt-4 sm:mt-0'>
            <h3 className='mb-4 text-2xl font-bold'>Latest Article</h3>
            {latestArticleQuery?.loading
              ? Array(4)
                  .fill(0)
                  .map((_, i) => <RelatedArticleCardSkeleton key={i} />)
              : latestArticleQuery?.data?.posts?.nodes?.map((post: any) => (
                  <RelatedArticleCard
                    onClick={() => router.push(ARTICLE_PATH(post?.categories?.nodes?.[0]?.slug, post.slug))}
                    key={post?.id}
                    image={{
                      src: `${process.env.NEXT_PUBLIC_SITE_ASSETS}${post?.featuredImage?.node?.mediaDetails?.file}`,
                      alt: post?.title,
                      width: post?.featuredImage?.node?.mediaDetails?.width,
                      height: post?.featuredImage?.node?.mediaDetails?.height
                    }}
                    createdAt={post?.date}
                    title={post?.title}
                  />
                ))}
          </div>
        </section>
      </main>
    </>
  )
}

ArticleBlog.getLayout = function getLayout(page: ReactElement) {
  return <BlogPageBase>{page}</BlogPageBase>
}

export default ArticleBlog
