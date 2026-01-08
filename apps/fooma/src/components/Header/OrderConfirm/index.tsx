import Image from 'next/image'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'
import { useRouter } from 'next/router'

const Component: React.FC<TYPE.IProps> = () => {
  const router = useRouter()

  return (
    <div className='sticky top-0 flex justify-between items-center px-5 py-3 bg-scaffold-100'>
      <div className='flex-none w-6 h-6 rotate-180' onClick={() => router.back()}>
        <Image src={SVG.ChevronRight} alt='' width={24} height={24} />
      </div>
      <div>
        <COMPONENT.TextL variant='white/100' type='bold'>
          Order Confirmation
        </COMPONENT.TextL>
      </div>
      <div className='flex-none w-6 h-6 invisible'>
        <Image src={SVG.ChevronRight} alt='' width={24} height={24} />
      </div>
    </div>
  )
}

export default Component
