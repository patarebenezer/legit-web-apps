import Image from 'next/image'
import { useMemo } from 'react'
import * as IMG from '@/configs/images'

const Component: React.FC = () => {
  const RenderMain = useMemo(() => {
    return (
      <div className='flex items-center gap-2 mt-6 px-5'>
        <Image src={IMG.InfoRed} alt='' width={24} height={24} />

        <div>
          <p className='text-xs text-red-400 font-normal'>This is a required question</p>
        </div>
      </div>
    )
  }, [])

  return RenderMain
}

export default Component
