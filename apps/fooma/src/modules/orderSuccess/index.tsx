import Image from 'next/image'
import { useRouter } from 'next/router'
import { useEffect, useMemo, useState } from 'react'
import { navigation } from '@utils/constants'
import { CoreHookMenu } from '@fooma/menu'
import * as COMPONENT from '@components/index'
import * as IMG from '@configs/Images'
import * as TYPE from './type'

const Page: React.FC<TYPE.IProps> = ({ baseUrl, outletId, transId }) => {
  const router = useRouter()

  const [hangingData, setHangingData] = useState<TYPE.IPropsHangingCart[]>([])

  const MutationHangingData = CoreHookMenu.useHangingData()

  useEffect(() => {
    if (outletId && transId) {
      MutationHangingData.mutate(
        {
          outletId,
          transId,
          transactionTypeValues: 'dineIn',
          statutesSubmitted: 'SUBMITTED',
          statutesWaiting: 'WAITING',
          mustCalculate: true,
          lifestyle: false
        },
        {
          onSuccess(response: any) {
            setHangingData(response?.data || [])
          }
        }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outletId, transId])

  const renderMain = useMemo(() => {
    return (
      <COMPONENT.BaseContainer>
        <COMPONENT.AlertDownload isScrolled={true} />

        <COMPONENT.PromoGeneral isFull />

        <div className='py-12 px-5'>
          <div className='flex justify-center mb-8'>
            <div className='mx-auto'>
              <Image className='object-contain' src={IMG.OrderSuccess} alt='' width={300} height={192} />
            </div>
          </div>
          <div className='text-center'>
            <COMPONENT.TextLLL className='mb-4' variant='white/100' type='bold'>
              Your order has been sent
            </COMPONENT.TextLLL>
            <COMPONENT.TextL variant='white/100' type='regular'>
              Please wait a moment,
            </COMPONENT.TextL>
            <COMPONENT.TextL variant='white/100' type='regular'>
              just enjoy your conversation
            </COMPONENT.TextL>
          </div>
        </div>

        {hangingData?.length && (
          <div className='fixed bottom-0 z-50 w-full max-w-md bg-scaffold-100 px-5 py-6'>
            <div className='grid grid-cols-1 gap-4'>
              <div
                role='button'
                onClick={() => {
                  router.push(
                    {
                      pathname: baseUrl + navigation.ORDER
                    },
                    undefined,
                    { shallow: true }
                  )
                }}
              >
                <COMPONENT.Button variant='primary' size='base' label='Back to Menu' />
              </div>
              <div
                role='button'
                onClick={() => {
                  router.push(
                    {
                      pathname: baseUrl + navigation.VIEW_ORDER,
                      query: { cartId: hangingData?.[1]?.carts?.[0]?.cartId }
                    },
                    undefined,
                    { shallow: true }
                  )
                }}
              >
                <COMPONENT.Button variant='ghost' size='base' label='Check your bill' />
              </div>
            </div>
          </div>
        )}
      </COMPONENT.BaseContainer>
    )
  }, [baseUrl, hangingData, router])

  return renderMain
}

export default Page
