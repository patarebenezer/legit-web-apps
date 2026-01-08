import Image from 'next/image'
import * as COMPONENT from '@components/index'
import * as IMG from '@configs/Images'
import { useEffect, useState } from 'react'
import { navigation } from '@utils/constants'
import { CoreHookMenu } from '@fooma/menu'
import { useRouter } from 'next/router'
import CustomModal from './CustomModal'

type PageProps = {
  baseUrl: any
  cartId: any
  transId: any
}

const WaitingCashierPayment = ({ baseUrl, cartId, transId }: PageProps) => {
  const router = useRouter()
  const [isNotPayment, setIsNotPayment] = useState(false)
  const [isCheckPayment, setCheckPayment] = useState(false)
  const QueryAfterPayment = CoreHookMenu.useGetAfterPaid({ transId })

  const QueryCashierPaymentStatus = CoreHookMenu.useGetCashierPaymentStatus(transId, true)

  const onCancelPayment = () => {
    router.push(
      {
        pathname: `/${baseUrl}/view-order`,
        query: { cartId }
      },
      undefined,
      { shallow: true }
    )
  }

  useEffect(() => {
    if (QueryCashierPaymentStatus?.data?.data?.isPaid) {
      if (
        QueryCashierPaymentStatus?.data?.data?.isClaim &&
        QueryAfterPayment?.data?.data?.canSeeDigitalReceipt == false
      ) {
        router.push(
          {
            pathname: baseUrl + navigation.CLOSE_ORDER
          },
          undefined,
          { shallow: true }
        )
      } else {
        router.push(
          {
            pathname: `/${baseUrl}/payment-success`,
            query: { cartId }
          },
          undefined,
          { shallow: true }
        )
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    baseUrl,
    cartId,
    router,
    QueryCashierPaymentStatus?.data?.data,
    QueryAfterPayment?.data?.data?.canSeeDigitalReceipt
  ])

  return (
    <>
      <CustomModal.NotCompletedPayment
        open={isNotPayment}
        onClose={() => {
          setIsNotPayment(false)
          setCheckPayment(false)
        }}
      />
      <COMPONENT.BaseContainer>
        {QueryCashierPaymentStatus.isFetching && isCheckPayment ? <COMPONENT.LoadingLifestyle /> : null}
        <COMPONENT.AlertDownload isScrolled={true} />

        {/* <COMPONENT.Promo203040 classNames='mt-5' /> */}

        <div className='flex flex-col px-5 py-10 space-y-5'>
          <div className='flex flex-col items-center justify-center space-y-4 grow'>
            <Image alt='payment-cashier' src={IMG.Payment} width={328} height={300} placeholder='blur' />
            <div>
              <COMPONENT.TextLLL variant='white/100' type='bold'>
                Let’s go to cashier
              </COMPONENT.TextLLL>
            </div>
            <div className='text-center'>
              <COMPONENT.TextL variant='white/80' type='regular'>
                You can go to cashier to finish your payment and let the staff know if you want to use your coins.
              </COMPONENT.TextL>
            </div>
          </div>

          <div className='items-end space-y-6'>
            <COMPONENT.Button
              loading={QueryCashierPaymentStatus.isLoading}
              disabled={QueryCashierPaymentStatus.isLoading}
              onClick={() => {
                setCheckPayment(true)
                QueryCashierPaymentStatus.refetch()
                if (!QueryCashierPaymentStatus?.data?.data?.isPaid) {
                  setIsNotPayment(true)
                }
              }}
              size='base'
              variant='primary'
              label='I have completed payment'
            />
            <div className='text-center' onClick={onCancelPayment}>
              <COMPONENT.TextLL variant='white/80' type='bold'>
                Cancel Payment
              </COMPONENT.TextLL>
            </div>
          </div>
        </div>
      </COMPONENT.BaseContainer>
    </>
  )
}

export default WaitingCashierPayment
