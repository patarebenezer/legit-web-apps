import { HTMLAttributes } from 'react'
import Image from 'next/image'

import type { ImageType } from '@/types'
import { truncate, formatDate } from '@/utils'
import { FALLBACK_IMAGE } from '@/constants'

interface RelatedCardProps extends HTMLAttributes<HTMLDivElement> {
  image: ImageType
  createdAt: string
  title: string
}

export function RelatedArticleCard({ image, createdAt, title, ...rest }: RelatedCardProps) {
  return (
    <div
      className='flex w-full space-x-2 cursor-pointer hover:text-dandelion-500 transition duration-300 ease-in-out overflow-hidden'
      {...rest}
    >
      <div className='w-1/3 h-[80px]'>
        <div className='relative h-full hover:scale-[1.01] transform transition duration-500'>
          <Image
            className='object-cover w-full rounded'
            src={image.src || FALLBACK_IMAGE}
            alt={image.alt}
            fill
            sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
          />
        </div>
      </div>
      <div className='text-sm w-2/3'>
        <p>{truncate(title, 40)}</p>
        <p className='text-white-50'>{formatDate(createdAt)}</p>
      </div>
    </div>
  )
}
