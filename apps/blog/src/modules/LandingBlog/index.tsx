import { ReactElement, useEffect, useState } from 'react'
import BlogPageBase from '@/components/Layouts/BlogPageBase'
import { CategoryCarousel } from './sections/CategoryCarousel'

import { useGetCategories, useGetLatestArticle } from '@/services'
import { NextPageWithLayout } from '@/types'
import { BlogBannerSection } from './sections/BlogBanner'

const LandingBlog: NextPageWithLayout = () => {
  const { data } = useGetCategories()
  const latestArticleQuery = useGetLatestArticle()

  const [dataCategory, setDataCategory] = useState([])

  useEffect(() => {
    if (data?.categories?.nodes) {
      setDataCategory(() =>
        data?.categories?.nodes
          ?.filter((e: any) => e?.children?.edges?.length > 0)
          ?.reduce((res: any, post: any) => {
            post?.children?.edges?.forEach((e: any) => res.push(e?.node))

            return res
          }, [])
          ?.sort((a: any, b: any) => a.name - b.name)
      )
    }
  }, [data?.categories?.nodes])

  return (
    <main className='flex flex-col my-4 space-y-10'>
      <BlogBannerSection data={latestArticleQuery?.data?.posts?.nodes} />

      {dataCategory?.map((category: any) => (
        <CategoryCarousel key={category.id} data={category} />
      ))}
    </main>
  )
}

LandingBlog.getLayout = function getLayout(page: ReactElement) {
  return <BlogPageBase>{page}</BlogPageBase>
}

export default LandingBlog
