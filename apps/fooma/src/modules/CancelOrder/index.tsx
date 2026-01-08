import Image from 'next/image'
import * as COMPONENT from '@components/index'
import * as IMG from '@configs/Images'
import * as SVG from '@configs/Svgs'
import { useRouter } from 'next/router'
import * as TYPE from './type'
import { navigation, WA_CS } from '@utils/constants'
import { CoreHookMenu } from '@fooma/menu'

const Page: React.FC<TYPE.IProps> = ({ baseUrl, branchCode, cartId, companyCode, transId }) => {
  const router = useRouter()
  const MutationCancelPayment = CoreHookMenu.useCancelPaymentOnline()

  const onCancelPayment = () => {
    MutationCancelPayment.mutate(
      { transId },
      {
        onSuccess() {
          router.push(
            {
              pathname: baseUrl + navigation.VIEW_ORDER,
              query: { cartId: cartId }
            },
            undefined,
            { shallow: true }
          )
        },
        onError() {
          router.push(
            {
              pathname: baseUrl + navigation.VIEW_ORDER,
              query: { cartId: cartId }
            },
            undefined,
            { shallow: true }
          )
        }
      }
    )
  }

  const toWhatsApp = () => {
    if (typeof window !== 'undefined') {
      const message = 'Hello, can you help me?'
      const url = `https://wa.me/${WA_CS}?text=${encodeURIComponent(message)}`
      window.open(url, '_blank')
    }
  }

  return (
    <COMPONENT.BaseContainer className='flex flex-col space-y-5 px-5 py-6 mb-10'>
      <div className='sticky z-50 top-0 flex justify-between items-center py-3 bg-scaffold-100'>
        <div className='flex items-center gap-6'>
          <div className='flex-none rotate-180' onClick={onCancelPayment}>
            <Image src={SVG.CloseRounded} alt='' width={44} height={44} />
          </div>
        </div>
      </div>
      <div className='flex flex-col space-y-12 items-center text-center mt-12 grow'>
        <div className='flex flex-col space-y-4 items-center'>
          <Image alt='payment-cashier' src={IMG.Cancelled} />
          <div className='text-center'>
            <COMPONENT.TextLL variant='white/100' type='medium'>
              Hey, the Order is Cancelled
            </COMPONENT.TextLL>
          </div>
          <div className='space-y-1 text-center'>
            <COMPONENT.TextL variant='white/100' type='regular'>
              Looks like you took too long to finish your payment. But, you still able to order again.
            </COMPONENT.TextL>
          </div>
          <div className='fixed bottom-0 z-50 w-full max-w-md bg-gradient-to-t from-[#060D2C]/100 via-[#060D2C]/100 to-[#060D2C]/0 py-6'>
            <div className='px-5' onClick={onCancelPayment}>
              <COMPONENT.Button iscentered='true' variant='sp-orange-bg' size='base' label='Go to Cart' />
            </div>
            <div className='mt-5 px-5' role='button' onClick={toWhatsApp}>
              <COMPONENT.Button iscentered='true' variant='ghost' size='base' label='Contact Support' />
            </div>
          </div>
        </div>
      </div>
    </COMPONENT.BaseContainer>
  )
}

export default Page
