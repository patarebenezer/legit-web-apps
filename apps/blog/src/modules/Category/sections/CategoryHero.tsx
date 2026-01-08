import Image from 'next/image'
import { truncate, formatDate } from '@/utils'
import { FnbImage } from '@/configs/Images'
import { useRouter } from 'next/router'
import { ARTICLE_PATH } from '@/constants/pathnames'

type TCategoryHero = {
  categoryName: string
  description: string
  featuredPosts?: any[]
}

export default function CategoryHero({ categoryName = '', description = '', featuredPosts = [] }: TCategoryHero) {
  const router = useRouter()
  const category = router.query?.category as string

  const toPostDetail = (slug: string) => {
    router.push(ARTICLE_PATH(category, slug))
  }

  return (
    <>
      <div className='space-y-2'>
        <h1 className='text-4xl font-bold'>{categoryName}</h1>
        <p className='text-white-50'>{description}</p>
      </div>

      <section className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
        <div
          role='button'
          onClick={() => toPostDetail(featuredPosts?.[0]?.slug)}
          className='relative w-full sm:h-80 overflow-hidden rounded-3xl'
        >
          <Image className='object-cover' src={FnbImage} alt='Image 1' />
          <div className='absolute p-4 space-y-2 flex flex-col h-full top-0 left-0 justify-end'>
            <p className='font-bold sm:text-5xl text-3xl'>{truncate(featuredPosts?.[0]?.title, 50)}</p>
            <p className='font-medium text-white-50'>{formatDate(featuredPosts?.[0]?.date)}</p>
          </div>
        </div>
        {/* Desktop */}
        <div className='hidden sm:grid sm:grid-row-2 sm:h-80 overflow-hidden gap-2'>
          <div className='w-full h-full overflow-hidden flex gap-2'>
            {featuredPosts?.slice(1, 3)?.map(post => (
              <div
                key={post?.id}
                role='button'
                onClick={() => toPostDetail(post?.slug)}
                className='w-full h-full relative overflow-hidden rounded-3xl'
              >
                <Image className='object-cover' src={FnbImage} alt='Image 2' />
                <div className='absolute p-4 space-y-2 flex flex-col h-full top-0 left-0 justify-end'>
                  <p className='font-medium text-sm'>{truncate(post?.title, 50)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className='w-full h-full overflow-hidden flex gap-2'>
            {featuredPosts?.slice(3, 5)?.map(post => (
              <div
                key={post?.id}
                role='button'
                onClick={() => toPostDetail(post?.slug)}
                className='w-full h-full relative overflow-hidden rounded-3xl'
              >
                <Image className='object-cover' src={FnbImage} alt='Image 2' />
                <div className='absolute p-4 space-y-2 flex flex-col h-full top-0 left-0 justify-end'>
                  <p className='font-medium text-sm'>{truncate(post?.title, 50)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile */}
        <div className='flex sm:hidden gap-2 overflow-x-auto'>
          {featuredPosts?.slice(1, 5)?.map(post => (
            <div
              key={post?.id}
              role='button'
              onClick={() => toPostDetail(post?.slug)}
              className='flex-none w-3/4 h-[152px] relative overflow-hidden rounded-3xl'
            >
              <Image className='object-cover' src={FnbImage} alt='Image 2' />
              <div className='absolute p-4 space-y-2 flex flex-col h-full top-0 left-0 justify-end'>
                <p className='font-medium text-sm'>{truncate(post?.title, 50)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
