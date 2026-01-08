import cx from 'classnames'
import Image from 'next/image'
import { Background } from '@/configs/Images'

type Iprops = {
  children: React.ReactNode
  className?: string
}

function ContainerDeactive({ className = '', children }: Iprops) {
  return (
    <div className={cx('container mx-auto max-w-screen-md px-6', className)}>
      <div className='hidden sm:block'>
        <Image src={Background} alt='Hero Image' layout='fill' objectFit='cover' quality={100} />
      </div>
      <div className='relative'>{children}</div>
    </div>
  )
}

export default ContainerDeactive
