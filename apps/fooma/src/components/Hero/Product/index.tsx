import Image from 'next/image'
import * as IMG from '@configs/Images'
import * as TYPE from './type'

const Component: React.FC<TYPE.IProps> = () => {
  return (
    <div className='absolute top-0 -z-10 w-full h-[272px] rounded-b-3xl overflow-hidden'>
      <Image layout='fill' src={IMG.HeroProduct} alt='' />
    </div>
  )
}

export default Component
