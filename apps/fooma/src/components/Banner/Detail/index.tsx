import Image from 'next/image'
import { useRouter } from 'next/router'
import { useMemo } from 'react'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'

const Component: React.FC<TYPE.IProps> = ({ productImg }) => {
  const router = useRouter()

  const renderMain = useMemo(() => {
    return (
      <>
        <div className='fixed z-50 aspect-square top-5 w-full max-w-md h-11 flex justify-end px-5'>
          <div
            role='button'
            onClick={() => {
              router.back()
            }}
            className='w-11 z-50 grid place-content-center aspect-square h-max rounded-full bg-white-20'
          >
            <Image src={SVG.Close} alt='' width={24} height={24} />
          </div>
        </div>
        <div className='relative w-full h-[420px]'>
          {productImg && (
            <Image
              className='object-cover'
              layout='fill'
              src={productImg}
              alt=''
              onError={(e: any) => (e.target.style.display = 'none')}
            />
          )}
        </div>
      </>
    )
  }, [productImg, router])

  return renderMain
}

export default Component
