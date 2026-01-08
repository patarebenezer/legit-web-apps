import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

import { Arrow } from '@/configs/Images'

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className='text-xs sm:text-sm font-medium text-white-50'>
      <ol className='list-none p-0 inline-flex space-x-2 w-full overflow-x-auto'>
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={index} className='flex flex-none items-center space-x-2 uppercase'>
              {item.href ? (
                <Link className='hover:text-white-100' href={item.href}>
                  {item.label}
                </Link>
              ) : (
                <span>{item.label}</span>
              )}
              {!isLast && <Image src={Arrow} alt='Right Arrow' className='-rotate-90' />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumb
