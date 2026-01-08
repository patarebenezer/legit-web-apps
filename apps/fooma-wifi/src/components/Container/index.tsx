import cx from 'classnames'
import Image from 'next/image'
import * as IMG from '@/configs/images'

type Iprops = {
  children: React.ReactNode
  className?: string
}

function Container({ className = '', children }: Iprops) {
  return (
    <div className={cx('container mx-auto max-w-screen-md px-6', className)}>
      <div className='hidden sm:block'>
        <Image src={IMG.Background} alt='Hero Image' layout='fill' objectFit='cover' quality={100} />
      </div>
      <div className='relative'>{children}</div>
    </div>
  )
}

export default Container
