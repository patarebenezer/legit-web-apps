import * as SVG from '@configs/Svgs'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { ReactNode } from 'react'

type PageHeaderProps = {
  children: ReactNode
  backIcon?: boolean
  onBack?: () => void
  className?: string
}

const PageHeader = ({ children, backIcon = true, onBack }: PageHeaderProps) => {
  const router = useRouter()

  const back = () => {
    if (onBack) {
      return onBack()
    }

    router.back()
  }

  return (
    <div className='sticky top-0 flex gap-2 items-center p-3 z-10 bg-scaffold-100'>
      {backIcon && (
        <div className='flex-none w-6 h-6 rotate-180' onClick={back}>
          <Image src={SVG.ChevronRight} alt='' width={24} height={24} />
        </div>
      )}
      <div className='w-full flex justify-between items-center'>{children}</div>
    </div>
  )
}

export default PageHeader
