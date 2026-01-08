import Image from 'next/image'
import { truncate, formatDate } from '@/utils'
import { FnbImage } from '@/configs/Images'
import { useRouter } from 'next/router'
import { ARTICLE_PATH } from '@/constants/pathnames'

interface IProps {
  data: any[]
}

export function BlogBannerSection({ data }: IProps) {
  const router = useRouter()

  const toPostDetail = (category: string, slug: string) => {
    router.push(ARTICLE_PATH(category, slug))
  }

  return (
    <section className='grid grid-cols-1 gap-2 sm:grid-cols-2'>
      <div
        role='button'
        onClick={() => toPostDetail(data?.[0]?.categories?.nodes?.[0]?.slug, data?.[0]?.slug)}
        className='relative w-full overflow-hidden sm:h-80 rounded-3xl'
      >
        <Image className='object-cover' src={data?.[0]?.src} alt={data?.[0]?.alt || ''} />
        <div className='absolute top-0 left-0 flex flex-col justify-end h-full p-4 space-y-2'>
          <p className='text-3xl font-bold sm:text-5xl'>{truncate(data?.[0]?.title, 50)}</p>
          <p className='font-medium text-white-50'>{formatDate(data?.[0]?.date)}</p>
        </div>
      </div>
      <div className='flex-col hidden w-full gap-2 sm:flex sm:h-80'>
        <div
          role='button'
          onClick={() => toPostDetail(data?.[1]?.categories?.nodes?.[0]?.slug, data?.[1]?.slug)}
          className='relative w-full overflow-hidden h-1/2 rounded-3xl'
        >
          <Image className='object-cover' src={data?.[1]?.src || FnbImage} alt={data?.[1]?.alt || ''} />
          <div className='absolute top-0 left-0 flex flex-col justify-end h-full p-4 space-y-2'>
            <p className='text-4xl font-bold'>{truncate(data?.[1]?.title, 50)}</p>
          </div>
        </div>
        <div className='flex w-full gap-2 overflow-hidden h-1/2'>
          {data?.slice(2, 4)?.map(post => (
            <div
              key={post?.id}
              role='button'
              onClick={() => toPostDetail(post?.categories?.nodes?.[0]?.slug, post?.slug)}
              className='relative w-full h-full overflow-hidden rounded-3xl'
            >
              <Image className='object-cover' src={post?.src || FnbImage} alt={post?.alt || ''} />
              <div className='absolute top-0 left-0 flex flex-col justify-end h-full p-4 space-y-2'>
                <p className='text-sm font-medium'>{truncate(post?.title, 50)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Carousel */}
      <div className='flex gap-2 overflow-x-auto sm:hidden'>
        {data?.slice(1, 4)?.map(post => (
          <div key={post?.id} className='flex-none w-3/4 h-[112px] relative overflow-hidden rounded-3xl'>
            <Image className='object-cover' src={post?.src || FnbImage} alt={post?.alt || ''} />
            <div className='absolute top-0 left-0 flex flex-col justify-end h-full p-4 space-y-2'>
              <p className='text-sm font-medium'>{truncate(post?.title, 50)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
