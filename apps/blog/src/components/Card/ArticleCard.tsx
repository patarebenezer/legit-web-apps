import { HTMLAttributes } from 'react'
import Image from 'next/image'
import { formatDate, truncate } from '@/utils'
import { FALLBACK_IMAGE } from '@/constants'

interface ArticleCardProps extends HTMLAttributes<HTMLDivElement> {
  image: any
}

export function ArticleCard({ image, ...rest }: ArticleCardProps) {
  return (
    <div
      {...rest}
      className='flex flex-col w-full space-y-4 transition duration-300 ease-in-out cursor-pointer hover:text-dandelion-500'
    >
      <div className='relative h-[172px] overflow-hidden rounded-3xl hover:scale-[1.01] transform transition duration-500'>
        <Image
          className='object-cover w-full'
          fill
          src={
            `${process.env.NEXT_PUBLIC_SITE_ASSETS}${image?.featuredImage?.node?.mediaDetails?.file} ` || FALLBACK_IMAGE
          }
          alt={image?.alt || ''}
          sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
        />
      </div>
      <div className='space-y-2 text-sm'>
        <p>{truncate(image?.title, 60)}</p>
        <p className='text-white-50'>{formatDate(image?.date)}</p>
      </div>
    </div>
  )
}
