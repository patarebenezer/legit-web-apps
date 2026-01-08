import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

import { Arrow } from '@/configs/Images'
import { useGetLatestArticleByCategory } from '@/services'
import { ArticleCard } from '@/components/Card/ArticleCard'
import { useRouter } from 'next/router'
import { ARTICLE_PATH } from '@/constants/pathnames'

type MoveDirection = 'right' | 'left'

type CategoryCarouselProps = {
  data: any
}

export function CategoryCarousel({ data }: CategoryCarouselProps) {
  const router = useRouter()

  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [moveDirection, setMoveDirection] = useState<MoveDirection>('right')

  const dataCategory = useGetLatestArticleByCategory(data?.slug)
  const dataPosts = dataCategory?.data?.category?.posts?.nodes

  const toPostDetail = (slug: string) => {
    router.push(ARTICLE_PATH(data?.slug, slug))
  }

  const handleNextClick = (): void => {
    setMoveDirection('right')
    setActiveIndex(prevIndex => (prevIndex + 3) % dataPosts?.length)
  }

  const handlePrevClick = (): void => {
    setMoveDirection('left')
    setActiveIndex(prevIndex => (prevIndex + dataPosts?.length - 3) % dataPosts?.length)
  }

  const renderImages = () => {
    if (!dataPosts) return null

    const imageGroups = dataPosts?.slice(activeIndex, activeIndex + 3)

    return imageGroups.map((image: any) => {
      return <ArticleCard key={image.id} onClick={() => toPostDetail(image.slug)} image={image} />
    })
  }

  return (
    <div className='flex flex-col gap-8'>
      <h3 className='pb-4 text-2xl font-bold border-b-2 border-white-12'>{data?.name}</h3>
      <AnimatePresence mode='wait' initial={false}>
        <motion.div
          className='grid w-full grid-cols-1 gap-8 overflow-hidden sm:grid-cols-3 sm:gap-4'
          key={activeIndex}
          initial={{ x: moveDirection === 'right' ? '100%' : '-100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            ease: 'easeInOut',
            x: { type: 'spring', stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
        >
          {renderImages()}
        </motion.div>
      </AnimatePresence>
      <div className='flex gap-4'>
        <motion.button
          onClick={handlePrevClick}
          className='flex items-center justify-center w-8 h-8 shadow bg-white-5 disabled:opacity-50 disabled:cursor-not-allowed'
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          disabled={activeIndex === 0}
        >
          <Image src={Arrow} alt='Left Arrow' className='rotate-90' />
        </motion.button>
        <motion.button
          onClick={handleNextClick}
          className='flex items-center justify-center w-8 h-8 shadow bg-white-5 disabled:opacity-50 disabled:cursor-not-allowed'
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          disabled={activeIndex === dataPosts?.length - 3}
        >
          <Image src={Arrow} alt='Right Arrow' className='-rotate-90' />
        </motion.button>
      </div>
    </div>
  )
}
