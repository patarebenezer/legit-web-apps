import Image from 'next/image'
import * as SVG from '@configs/Svgs'

const Component: React.FC<{}> = () => {
  return (
    <div className='absolute top-2 right-5 z-10 w-10 aspect-square grid place-content-center rounded-full bg-white-5'>
      <Image src={SVG.Close} alt='' width={24} height={24} />
    </div>
  )
}

export default Component
