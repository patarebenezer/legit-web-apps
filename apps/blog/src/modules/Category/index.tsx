import { ReactElement, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useRouter } from 'next/router'
import cx from 'classnames'

import BlogPageBase from '@/components/Layouts/BlogPageBase'
import Breadcrumb from '@/components/Breadcrumb'
import CategoryHero from './sections/CategoryHero'
import { ArticleCard } from '@/components/Card/ArticleCard'
import { RelatedArticleCard } from '@/components/Card/RelatedArticleCard'
import { Arrow, DoubleArrow } from '@/configs/Images'
import { useGetPostsByCategory, useGetLatestArticleByCategory, useGetCategoryBySlug } from '@/services/'
import { ARTICLE_PATH, CATEGORY_PATH } from '@/constants/pathnames'
import { ArticleCardSkeleton } from '@/components/Skeletons/ArticleCardSkeleton'
import { PaginationSkeleton } from '@/components/Skeletons/PaginationSkeleton'
import { RelatedArticleCardSkeleton } from '@/components/Skeletons/RelatedArticleCardSkeleton'

import type { NextPageWithLayout } from '@/types'
import { truncate } from '@/utils'
import { PAGE_SIZE } from '@/constants'

const CategoryBlog: NextPageWithLayout = () => {
  const router = useRouter()
  const category = router.query?.category as string
  const queryPage = (router.query?.page || '1') as string
  const [firstMount, setFirstMount] = useState(true)

  const [currentPage, setCurrentPage] = useState<number>(Number(queryPage))

  const { data, loading, error } = useGetPostsByCategory({
    categorySlug: category,
    size: PAGE_SIZE,
    offset: (currentPage - 1) * PAGE_SIZE
  })
  const latestArticleQuery = useGetLatestArticleByCategory(category)
  const categoryQuery = useGetCategoryBySlug(category)

  const toPostDetail = (slug: string) => {
    router.push(ARTICLE_PATH(category, slug))
  }

  const replacePageParams = (category: string, page: number) => {
    router.replace(CATEGORY_PATH(category, page))
  }

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 })
    if (!firstMount) {
      replacePageParams(category, Number(currentPage))
    } else {
      setFirstMount(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage])

  useEffect(() => {
    setCurrentPage(Number(queryPage))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category])

  if (error) return null

  const totalPages = Math.ceil(data?.posts?.pageInfo?.offsetPagination?.total / PAGE_SIZE)
  const next = () => {
    setCurrentPage(prev => prev + 1)
  }
  const prev = () => {
    setCurrentPage(prev => prev - 1)
  }
  const jump = (page: number) => {
    setCurrentPage(page)
  }

  function renderPageLinks() {
    const pageLinks = []
    const initialMaxPages = 3
    const maxVisiblePages = totalPages > initialMaxPages ? initialMaxPages : totalPages // Maximum number of visible page links

    if (currentPage > Math.ceil(maxVisiblePages / 2) && totalPages > initialMaxPages) {
      // Render first page link
      pageLinks.push(
        <motion.button
          className={cx(
            'w-8 h-8 shadow border gap-0 bg-white-5 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed',
            {
              'border-white-12 text-white-100': currentPage !== 1,
              'border-[#F9A307] text-[#F9A307]': currentPage === 1
            }
          )}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => jump(1)}
        >
          <span>{1}</span>
        </motion.button>
      )

      // Render ellipsis
      pageLinks.push(<span key='ellipsis'>...</span>)
    }

    // Calculate start and end page numbers for visible page links
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

    // Adjust start and end page numbers if necessary
    if (endPage - startPage + 1 < maxVisiblePages) {
      if (startPage === 1) {
        endPage = maxVisiblePages
      } else {
        startPage = endPage - maxVisiblePages + 1
      }
    }

    // Render visible page links
    for (let i = startPage; i <= endPage; i++) {
      pageLinks.push(
        <motion.button
          key={i}
          className={cx(
            'w-8 h-8 shadow border gap-0 bg-white-5 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed',
            {
              'border-white-12 text-white-100': i !== currentPage,
              'border-[#F9A307] text-[#F9A307]': i === currentPage
            }
          )}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => jump(i)}
        >
          <span>{i}</span>
        </motion.button>
      )
    }

    if (currentPage < totalPages - Math.floor(maxVisiblePages / 2) && totalPages > initialMaxPages) {
      // Render ellipsis
      pageLinks.push(<span key='ellipsis2'>...</span>)

      // Render last page link
      pageLinks.push(
        <motion.button
          key={totalPages}
          className={cx(
            'w-8 h-8 shadow border gap-0 bg-white-5 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed',
            {
              'border-white-12 text-white-100': totalPages !== currentPage,
              'border-[#F9A307] text-[#F9A307]': totalPages === currentPage
            }
          )}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => jump(totalPages)}
        >
          <span>{totalPages}</span>
        </motion.button>
      )
    }

    return pageLinks
  }

  return (
    <main className='flex flex-col my-4 space-y-10'>
      <Breadcrumb items={[{ label: category }]} />

      <CategoryHero
        description={categoryQuery?.data?.category?.description}
        categoryName={categoryQuery?.data?.category?.name}
        featuredPosts={latestArticleQuery?.data?.category?.posts?.nodes?.slice(0, 5)}
      />

      <section className='grid grid-cols-1 gap-4 py-10 mt-8 border-t sm:grid-cols-3 border-t-white-12'>
        <div className='flex flex-col col-span-2 gap-8'>
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4'>
            {loading
              ? Array(PAGE_SIZE)
                  .fill(0)
                  .map((_, i) => <ArticleCardSkeleton key={i} />)
              : data?.posts?.nodes?.map((post: any) => (
                  <ArticleCard
                    onClick={() => toPostDetail(post.slug)}
                    key={post?.id}
                    image={{
                      id: post?.id,
                      title: post?.title,
                      src: `${process.env.NEXT_PUBLIC_SITE_ASSETS}${post.featuredImage?.node?.mediaDetails?.file}`,
                      alt: post?.slug,
                      desc: truncate(post?.title, 100),
                      date: post?.date,
                      width: post?.featuredImage?.node?.mediaDetails?.height,
                      height: post?.featuredImage?.node?.mediaDetails?.height,
                      ...post
                    }}
                  />
                ))}
          </div>
          {/* Pagination */}
          {loading ? (
            <PaginationSkeleton />
          ) : (
            <div className='flex flex-col items-start justify-between w-full gap-4 sm:flex-row sm:items-center sm:gap-2'>
              <div className='flex flex-wrap gap-2'>
                <motion.button
                  className='items-center justify-center hidden w-8 h-8 gap-0 border shadow border-white-12 bg-white-5 sm:flex disabled:opacity-50 disabled:cursor-not-allowed'
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  disabled={currentPage === 1}
                  onClick={() => jump(1)}
                >
                  <Image src={DoubleArrow} alt='Left Arrow' />
                </motion.button>
                <motion.button
                  className='flex items-center justify-center w-8 h-8 gap-0 border shadow border-white-12 bg-white-5 disabled:opacity-50 disabled:cursor-not-allowed'
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  disabled={currentPage === 1}
                  onClick={prev}
                >
                  <Image src={Arrow} alt='Left Arrow' className='rotate-90' />
                </motion.button>
                {/* Page item */}
                {renderPageLinks()}
                <motion.button
                  className='flex items-center justify-center w-8 h-8 gap-0 border shadow border-white-12 bg-white-5 disabled:opacity-50 disabled:cursor-not-allowed'
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  disabled={currentPage === totalPages}
                  onClick={next}
                >
                  <Image src={Arrow} alt='Left Arrow' className='-rotate-90' />
                </motion.button>
                <motion.button
                  className='items-center justify-center hidden w-8 h-8 gap-0 border shadow border-white-12 bg-white-5 sm:flex disabled:opacity-50 disabled:cursor-not-allowed'
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  disabled={currentPage === totalPages}
                  onClick={() => jump(totalPages)}
                >
                  <Image src={DoubleArrow} alt='Left Arrow' className='-rotate-180' />
                </motion.button>
              </div>
              <div>
                <p>
                  Page {currentPage} of {totalPages}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className='flex flex-col gap-2 mt-4 sm:mt-0'>
          <h3 className='mb-4 text-2xl font-bold'>Latest Article</h3>
          {latestArticleQuery?.loading
            ? Array(4)
                .fill(0)
                .map((_, i) => <RelatedArticleCardSkeleton key={i} />)
            : latestArticleQuery?.data?.category?.posts?.nodes?.map((post: any) => (
                <RelatedArticleCard
                  onClick={() => toPostDetail(post.slug)}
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
  )
}

CategoryBlog.getLayout = function getLayout(page: ReactElement) {
  return <BlogPageBase>{page}</BlogPageBase>
}

export default CategoryBlog
