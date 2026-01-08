import Image from 'next/image'
import { useRouter } from 'next/router'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'

const CartPage: React.FC<{}> = () => {
  const router = useRouter()

  return (
    <COMPONENT.BaseContainer className='flex flex-col'>
      <COMPONENT.PageHeader backIcon={false}>
        <div></div>
        <COMPONENT.TextL variant='white/100' type='medium'>
          Cart
        </COMPONENT.TextL>
        <div
          role='button'
          onClick={() => {
            router.back()
          }}
          className='grid place-items-center h-11 w-11 p-2 bg-white-20 rounded-3xl'
        >
          <Image src={SVG.Close} alt='close' />
        </div>
      </COMPONENT.PageHeader>
      <div className='flex justify-center mt-10 pr-8'>
        <Image src={SVG.EmptyCart} alt='empty-cart' />
      </div>
      <div className='absolute right-0 bottom-0'>
        <Image src={SVG.GreyEllipse} alt='ellipse' />
      </div>
      <div className='w-52 absolute bottom-20 right-5 space-y-4'>
        <COMPONENT.TextLL variant='white/100' type='bold' className='text-right'>
          You don’t have anything in cart
        </COMPONENT.TextLL>
        <div
          role='button'
          onClick={() => {
            router.back()
          }}
          className='flex justify-end mt-5'
        >
          <COMPONENT.Button label='Back to outlet' size='xs' variant='primary' />
        </div>
      </div>
    </COMPONENT.BaseContainer>
  )
}

export default CartPage
