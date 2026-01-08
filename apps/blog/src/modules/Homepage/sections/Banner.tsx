import { useRef } from 'react'
import Image from 'next/image'
import { Masonry1 } from '@/configs/Images'

export function HomepageBanner() {
  const containerRef = useRef(null)

  return (
    <div ref={containerRef} className='hidden sm:block relative'>
      <Image src={Masonry1} alt='Hero Image' width={1024} height={455.42} />
    </div>
  )
}
