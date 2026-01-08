import moment from 'moment'
import { size, toUpper } from 'lodash'
import { useEffect, useMemo } from 'react'
import { useRouter } from 'next/router'
import type { GetServerSideProps, NextPage } from 'next/types'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { CoreHookMenu } from '@fooma/menu'
import { CoreUtilsCookies } from '@fooma/utils'
import * as COMPONENT from '@components/index'
import * as MODULE from '@modules/index'
import ViewOrderModule from '@modules/ViewOrder'
import ViewOrderLifeStyleModule from '@modules/ViewOrderLifeStyle'
import ViewOrderLifeStylePaidModule from '@modules/ViewOrderLifeStylePaid'

import WaitingOnlinePayment from '@modules/WaitingOnlinePayment'
import WaitingCashierPayment from '@modules/WaitingCashierPayment'
import PaymentSuccess from '@modules/PaymentSuccess'
import Feedback from '@modules/Feedback'
import useCreateSession from '@hooks/useCreateSession'
import { useMount } from '@utils/commons'
import LogRocket from 'logrocket'

const uuidv4 = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

const SessionProvider = ({ children }: { children: React.ReactNode }) => {
  const deviceID = CoreUtilsCookies.getCookie('deviceID')
  const generateID = uuidv4()
  let cookiesDeviceId = deviceID

  useEffect(() => {
    if (!deviceID) {
      cookiesDeviceId = generateID
      CoreUtilsCookies.setCookie('deviceID', generateID.toString())
    }
  }, [deviceID])

  const access_createdTime = CoreUtilsCookies.getCookie('access_createdTime')
  const access_token = CoreUtilsCookies.getCookie('access_token')

  const timeNow = moment()

  const duration = moment.duration(timeNow.diff(access_createdTime ?? moment().add(-1, 'days')))
  const timeDuration = duration.asMinutes()

  const { mutate: mutateSession } = useCreateSession()

  useMount(() => {
    try {
      mutateSession(
        { deviceId: cookiesDeviceId?.toString() },
        {
          onSuccess: (response: any) => {
            if (response) {
              CoreUtilsCookies.setCookie('access_createdTime', response?.data?.data?.token?.expires_in)
              CoreUtilsCookies.setCookie('access_token', response?.data?.data?.token?.access_token)

              LogRocket.identify(cookiesDeviceId?.toString() ?? 'pwa_id', {
                deviceId: cookiesDeviceId?.toString() ?? ''
              })
            }
          },
          onError: _err => {
            console.log(_err)
          }
        }
      )
    } catch (error) {
      console.log('error', error)
    }
  })

  if (!access_token || Math.ceil(timeDuration) > 30) {
    return <COMPONENT.LoadingLottie />
  }

  return <>{children}</>
}

const MainComponent: NextPage = () => {
  const router = useRouter()

  const access_token = CoreUtilsCookies.getCookie('access_token')
  const companyCodeCookie = CoreUtilsCookies.getCookie('companyCode')
  const branchCodeCookie = CoreUtilsCookies.getCookie('branchCode')
  const transIdCookie = CoreUtilsCookies.getCookie('transId')

  const slug = router.query.slug! ?? ''

  const QueryOutletId = CoreHookMenu.useGetOutletId({
    outletCode: slug?.length > 3 ? slug[1]?.toString() : ''
  })

  const MutationCancelPayment = CoreHookMenu.useCancelPaymentOnline()

  useEffect(() => {
    const onlinePaymentTransId = localStorage.getItem('online_payment_trans_id')

    if (onlinePaymentTransId) {
      MutationCancelPayment.mutate({ transId: onlinePaymentTransId })
      localStorage.removeItem('online_payment_trans_id')
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (
      slug?.[3] === 'order-closed' ||
      companyCodeCookie !== slug[0].toString() ||
      branchCodeCookie !== slug[1].toString() ||
      transIdCookie !== slug[2].toString()
    ) {
      CoreUtilsCookies.setCookie('isStaySplashScreen', '')
      CoreUtilsCookies.setCookie('isStayDownloadFooma', 'true')
      CoreUtilsCookies.setCookie('isSkipPhoneNumber', '')
      CoreUtilsCookies.setCookie('isSuccessSilentRegis', '')
      CoreUtilsCookies.setCookie('isSkipSilentRegistFirst', '')
      CoreUtilsCookies.setCookie('isSkipLifestyle', '')
      CoreUtilsCookies.setCookie('isSkipNPSResto', '')
      localStorage.removeItem('fooma_resto_phone_number')
      localStorage.removeItem('fooma_phone_number')
    }
  }, [branchCodeCookie, companyCodeCookie, slug, transIdCookie])

  useEffect(() => {
    if (slug?.length > 3) {
      CoreUtilsCookies.setCookie('companyCode', slug[0].toString())
      CoreUtilsCookies.setCookie('branchCode', slug[1].toString())
      CoreUtilsCookies.setCookie('transId', slug[2].toString())
    }
  }, [slug])

  const renderMain = useMemo(() => {
    if (slug?.length < 3) {
      return null
    }

    const menuPosition = slug[3] ?? ''
    const companyCode = slug[0].toString()
    const branchCode = slug[1].toString()
    const transId = slug[2].toString()
    const baseUrl = `${companyCode}/${branchCode}/${transId}`
    const _outletGroup = toUpper(QueryOutletId?.data?.data?.outletGroup)

    if (_outletGroup === 'LIFESTYLE') {
      //#region LIFESTYLE
      switch (menuPosition) {
        case 'order':
          return (
            <ViewOrderLifeStyleModule
              baseUrl={baseUrl}
              branchCode={branchCode}
              cartId={router.query.cartId}
              companyCode={companyCode}
              transId={transId}
              outletId={QueryOutletId?.isSuccess ? QueryOutletId?.data?.data?.outletId : 0}
            />
          )
        case 'payment-success':
          return (
            <ViewOrderLifeStylePaidModule
              baseUrl={baseUrl}
              branchCode={branchCode}
              cartId={router.query.cartId}
              companyCode={companyCode}
              transId={transId}
              outletId={QueryOutletId?.isSuccess ? QueryOutletId?.data?.data?.outletId : 0}
            />
          )
        case 'order-closed':
          return (
            <MODULE.ReceiptPreview
              baseUrl={baseUrl}
              branchCode={branchCode}
              cartId={router.query.cartId}
              companyCode={companyCode}
              transId={transId}
              outletId={QueryOutletId?.isSuccess ? QueryOutletId?.data?.data?.outletId : 0}
            />
          )
        default:
          return null
      }
      //#endregion
    } else {
      //#region RESTO
      switch (menuPosition) {
        case 'order':
          return (
            <MODULE.Order
              baseUrl={baseUrl}
              branchCode={branchCode}
              companyCode={companyCode}
              isSuccess={size(access_token) > 20}
              outletId={QueryOutletId?.isSuccess ? QueryOutletId?.data?.data?.outletId : 0}
              transId={transId}
            />
          )

        case 'add-menu':
          return (
            <MODULE.AddMenu
              baseUrl={baseUrl}
              companyCode={companyCode}
              outletId={QueryOutletId?.isSuccess ? QueryOutletId?.data?.data?.outletId : 0}
              productId={router.query.productId}
              transId={transId}
              visitPurpose={router.query.visitPurpose}
              visitPurposeId={router.query.visitPurposeId}
            />
          )

        case 'update-menu':
          return (
            <MODULE.UpdateMenu
              baseUrl={baseUrl}
              companyCode={companyCode}
              cartId={router.query.cartId}
              outletId={QueryOutletId?.isSuccess ? QueryOutletId?.data?.data?.outletId : 0}
              productId={router.query.productId}
              visitPurpose={router.query.visitPurpose}
              visitPurposeId={router.query.visitPurposeId}
              transId={transId}
            />
          )

        case 'view-summary':
          return (
            <MODULE.ViewSummary
              baseUrl={baseUrl}
              branchCode={branchCode}
              cartId={router.query.cartId}
              companyCode={companyCode}
              transId={transId}
            />
          )

        case 'cancel-order':
          return (
            <MODULE.CancelOrder
              baseUrl={baseUrl}
              branchCode={branchCode}
              cartId={router.query.cartId}
              companyCode={companyCode}
              transId={transId}
            />
          )

        case 'view-order':
          return (
            <ViewOrderModule
              baseUrl={baseUrl}
              branchCode={branchCode}
              cartId={router.query.cartId}
              companyCode={companyCode}
              transId={transId}
            />
          )

        case 'order-confirm':
          return <MODULE.OrderConfirm baseUrl={baseUrl} cartId={router.query.cartId} transId={transId.toString()} />

        case 'order-success':
          return (
            <MODULE.OrderSuccess
              baseUrl={baseUrl}
              transId={transId.toString()}
              outletId={QueryOutletId?.isSuccess ? QueryOutletId?.data?.data?.outletId : 0}
            />
          )

        case 'waiting-online-payment':
          return (
            <WaitingOnlinePayment
              baseUrl={baseUrl}
              cartId={router.query.cartId!}
              transId={transId}
              externalId={router.query.externalId!}
            />
          )

        case 'waiting-cashier-payment':
          return <WaitingCashierPayment baseUrl={baseUrl} cartId={router.query.cartId} transId={transId} />

        case 'payment-success':
          return (
            <PaymentSuccess
              baseUrl={baseUrl}
              branchCode={branchCode}
              cartId={router.query.cartId}
              companyCode={companyCode}
              transId={transId}
            />
          )

        case 'feedback':
          return (
            <Feedback
              cartId={router.query.cartId}
              outletDetail={QueryOutletId?.isSuccess ? QueryOutletId?.data?.data : {}}
              baseUrl={baseUrl}
            />
          )

        case 'order-closed':
          return <MODULE.OrderClosed transId={transId} />

        case 'cart':
          return <MODULE.EmptyCart />

        case 'search':
          return (
            <MODULE.Search
              baseUrl={baseUrl}
              branchCode={branchCode}
              companyCode={companyCode}
              isSuccess={size(access_token) > 20}
              transId={transId}
              cartId={router.query.cartId}
            />
          )

        case 'thankyou':
          return <MODULE.ThankYou />

        default:
          return null
      }
      //#endregion
    }
  }, [
    slug,
    QueryOutletId?.data?.data,
    QueryOutletId?.isSuccess,
    router.query.cartId,
    router.query.productId,
    router.query.visitPurpose,
    router.query.visitPurposeId,
    router.query.externalId,
    access_token
  ])

  return renderMain
}

const Page = () => {
  return (
    <SessionProvider>
      <MainComponent />
    </SessionProvider>
  )
}

export default Page

/**
 *
 * @param context
 * karena dynamic link jd harus pake ssr
 * @returns
 */
export const getServerSideProps: GetServerSideProps = async context => {
  const { locale } = context
  if (!locale) {
    throw new Error('locale not found')
  }
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common']))
    }
  }
}
