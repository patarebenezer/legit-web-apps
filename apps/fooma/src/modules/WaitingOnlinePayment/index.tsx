import Image, { StaticImageData } from 'next/image'
import { useRouter } from 'next/router'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import cx from 'classnames'
import { useEffect, useRef, useState } from 'react'
import { CoreHookMenu } from '@fooma/menu'
import { navigation } from '@utils/constants'
import { getBrowser } from '@utils/commons'
import CustomModal from './CustomModal'

type ICardPayment = {
  step: number
  description: React.ReactNode
  icon: string | StaticImageData
  borderY?: boolean
}

const CardPaymentGuide = ({ step, description, icon, borderY = false }: ICardPayment) => (
  <div className={cx('flex w-full px-3 py-4 items-center space-x-4', { 'border-y border-white-12': borderY })}>
    <div className='p-3 w-[32px] h-[32px] flex justify-center items-center rounded-lg bg-white-5'>
      <COMPONENT.TextL variant='white/100' type='bold'>
        {step}
      </COMPONENT.TextL>
    </div>
    <div className='grow'>{description}</div>
    <div className='flex-none justify-self-end'>
      <Image src={icon} alt='notification' width={20} height={20} />
    </div>
  </div>
)

const DURATION = 1 * 60

type PageProps = {
  baseUrl: any
  cartId: any
  transId: string
  externalId: any
}

const WaitingOnlinePayment = ({ baseUrl, cartId, transId, externalId }: PageProps) => {
  const router = useRouter()

  const MutationCancelPayment = CoreHookMenu.useCancelPaymentOnline()

  const QueryOnlinePaymentStatus = CoreHookMenu.useGetOnlinePaymentStatus(transId)
  const QueryAfterPayment = CoreHookMenu.useGetAfterPaid({ transId })

  const intervalRef = useRef<ReturnType<typeof setInterval>>()
  const [isNotPayment, setIsNotPayment] = useState(false)
  const [isRedirectPayment, setIsRedicrectPayment] = useState(false)

  const [timer, setTimer] = useState(DURATION)
  const minutes = parseInt((timer / 60).toString(), 10)
  const seconds = parseInt((timer % 60).toString(), 10)

  const onCancelPayment = () => {
    MutationCancelPayment.mutate(
      { transId },
      {
        onSuccess() {
          router.replace(
            {
              pathname: `/${baseUrl}/view-order`,
              query: { cartId }
            },
            undefined,
            { shallow: true }
          )
        },
        onError() {
          router.replace(
            {
              pathname: `/${baseUrl}/view-order`,
              query: { cartId }
            },
            undefined,
            { shallow: true }
          )
        }
      }
    )
  }

  useEffect(() => {
    if (router.query.redirectUrl && externalId) {
      const onlinePaymentStatus = localStorage.getItem('online_payment')

      /**
       * TODO
       * catet status user sedang bayar bisa di localstorage atau session
       * trus listen di bootstrap untuk hit cancel payment
       * reproduce nya user bayar trus swipe back2 atau kill browser trus scan ulang
       * transaksi nya bakal gantung
       */

      if (externalId?.includes('ovo')) {
        localStorage.setItem('online_payment_trans_id', transId)
      }

      if (onlinePaymentStatus === 'redirecting_url') {
        localStorage.removeItem('online_payment')
        window.open(
          router?.query?.redirectUrl?.toString(),
          getBrowser()?.toLowerCase().includes('safari') && externalId === 'gopay' ? '_self' : '_self'
        )
      }
    }
  }, [router.query.redirectUrl, externalId, transId])
  console.log('<<a', router.query)
  console.log('<<externalId', externalId, isRedirectPayment)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setTimer(prev => prev - 1)
    }, 1000)

    return () => clearInterval(intervalRef.current)
  }, [])

  useEffect(() => {
    if (timer <= 0) {
      clearInterval(intervalRef.current)
      router.push(
        {
          pathname: baseUrl + navigation.CANCEL_ORDER,
          query: { cartId: cartId }
        },
        undefined,
        { shallow: true, scroll: true }
      )
      setIsNotPayment(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timer])

  useEffect(() => {
    if (QueryOnlinePaymentStatus?.data?.data?.isPaid) {
      router.push(
        {
          pathname: `/${baseUrl}/payment-success`,
          query: { cartId }
        },
        undefined,
        { shallow: true }
      )
      setIsNotPayment(false)
    }
  }, [QueryOnlinePaymentStatus?.data?.data?.isPaid, baseUrl, cartId, router])

  useEffect(() => {
    if (
      QueryOnlinePaymentStatus?.data?.data?.isPaid &&
      QueryOnlinePaymentStatus?.data?.data?.isClaim &&
      QueryAfterPayment?.data?.data?.canSeeDigitalReceipt == false
    ) {
      router.push(
        {
          pathname: baseUrl + navigation.CLOSE_ORDER
        },
        undefined,
        { shallow: true }
      )
      setIsNotPayment(false)
    }
  }, [
    QueryOnlinePaymentStatus?.data?.data?.isPaid,
    baseUrl,
    cartId,
    router,
    QueryOnlinePaymentStatus?.data?.data?.isClaim,
    QueryAfterPayment?.data?.data?.canSeeDigitalReceipt
  ])

  const toOnlinePayment = () => {
    if (typeof window !== 'undefined') {
      window.open(
        router?.query?.redirectUrl?.toString(),
        getBrowser()?.toLowerCase().includes('safari') && externalId === 'gopay' ? '_self' : '_self'
      )
    }
  }

  return (
    <>
      <CustomModal.NotCompletedPayment
        open={isNotPayment}
        onClose={() => {
          setIsNotPayment(false)
        }}
        onContinue={toOnlinePayment}
      />
      <COMPONENT.BaseContainer className='relative flex flex-col p-5'>
        <div className='sticky z-50 top-0 flex justify-between items-center py-3 bg-scaffold-100'>
          <div className='flex items-center gap-6'>
            <div className='flex-none rotate-180' onClick={onCancelPayment}>
              <Image src={SVG.CloseRounded} alt='' width={44} height={44} />
            </div>
          </div>
        </div>

        <div className='flex flex-col items-center space-y-3'>
          <div className='relative'>
            <Image src={SVG.CountDownIcon} alt='countdown' />
            <div className='absolute bottom-[-2rem] w-full flex justify-center items-center flex-col'>
              <COMPONENT.TextLL type='medium' variant='white/80' className='mb-4'>
                {minutes < 10 ? '0' + minutes : minutes}:{seconds < 10 ? '0' + seconds : seconds}
              </COMPONENT.TextLL>

              {/* <COMPONENT.TextM type='regular' variant='white/50'>
              Finish Your Payment
            </COMPONENT.TextM> */}
            </div>
          </div>
        </div>

        {/* <COMPONENT.CardContainer className='mt-12'>
        <CardPaymentGuide
          step={1}
          description={
            <>
              <COMPONENT.TextM type='regular' variant='white/80'>
                Open your chosen payment app
              </COMPONENT.TextM>
              <COMPONENT.TextM type='regular' variant='white/80'>
                or tap the “notification” you’ve
              </COMPONENT.TextM>
              <COMPONENT.TextM type='regular' variant='white/80'>
                received
              </COMPONENT.TextM>
            </>
          }
          icon={SVG.StepNotif}
        />
        <CardPaymentGuide
          step={2}
          description={
            <>
              <COMPONENT.TextM type='regular' variant='white/80'>
                Then confirm payment
              </COMPONENT.TextM>
              <COMPONENT.TextM type='regular' variant='white/80'>
                as displayed
              </COMPONENT.TextM>
            </>
          }
          icon={SVG.StepChecked}
          borderY
        />
        <CardPaymentGuide
          step={3}
          description={
            <>
              <COMPONENT.TextM type='regular' variant='white/80'>
                Back to Fooma app to check your
              </COMPONENT.TextM>
              <COMPONENT.TextM type='regular' variant='white/80'>
                order
              </COMPONENT.TextM>
            </>
          }
          icon={SVG.Fooma}
        />
      </COMPONENT.CardContainer> */}

        <div className='mt-12 w-full flex justify-center items-center flex-col'>
          <COMPONENT.TextM type='regular' variant='white/100'>
            Redirecting you to complete your
          </COMPONENT.TextM>
          <COMPONENT.TextM type='regular' variant='white/100'>
            payment,
          </COMPONENT.TextM>
          <div className='flex flex-row gap-2'>
            <COMPONENT.TextM type='regular' variant='white/100'>
              If nothing happen
            </COMPONENT.TextM>
            <div className='pointer' onClick={toOnlinePayment}>
              <COMPONENT.TextM type='regular' variant='scl-green/100'>
                Tap Here
              </COMPONENT.TextM>
            </div>
          </div>
        </div>

        <div className='absolute left-0 w-full p-4 bottom-4'>
          <COMPONENT.Button
            disabled={MutationCancelPayment.isLoading}
            loading={MutationCancelPayment.isLoading}
            onClick={() => {
              if (QueryOnlinePaymentStatus?.data?.data?.isPaid) {
                router.push(
                  {
                    pathname: `/${baseUrl}/payment-success`,
                    query: { cartId }
                  },
                  undefined,
                  { shallow: true }
                )
                setIsNotPayment(false)
              }
              if (!QueryOnlinePaymentStatus?.data?.data?.isPaid) {
                setIsNotPayment(true)
              }
            }}
            label='I have completed payment'
            size='base'
            variant='sp-orange-bg'
          />
        </div>
      </COMPONENT.BaseContainer>
    </>
  )
}

export default WaitingOnlinePayment
