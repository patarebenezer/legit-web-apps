import { useState, useMemo, useEffect, useCallback } from 'react'
import { capitalize } from 'lodash'
import Image from 'next/image'
import { useRouter } from 'next/router'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import { CoreHookMenu } from '@fooma/menu'
import { CoreUtilsCookies, CoreUtilsNumbro } from '@fooma/utils'

import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import Modal from '@mui/material/Modal'
import { navigation, urlSeeHistory } from '@utils/constants'
import moment from 'moment'

type PageProps = {
  baseUrl: string
  cartId: any
  transId: string
  companyCode: string
  branchCode: string
}

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const PaymentSuccess = ({ baseUrl, cartId, transId, branchCode, companyCode }: PageProps) => {
  const router = useRouter()

  // Local State
  const [dataDetailCart, setDataDetailCart] = useState<any>({})
  const [dataOrderDetail, setDataOrderDetail] = useState<any>({})
  const [potencyCoin, setPotencyCoin] = useState<number>(0)

  // Query and Mutation
  const SnapshotDetailCart = CoreHookMenu.useGetDetailCart()
  const SnapshotGetPotencyCoin = CoreHookMenu.useGetPotencyCoin()
  const SnapshotGetMyOrderDetail = CoreHookMenu.useGetMyOrderDetail()
  const SnapshotDownloadTransaction = CoreHookMenu.useDownloadTransaction()
  const MutationEBill = CoreHookMenu.useSendEBill()
  const QueryAfterPayment = CoreHookMenu.useGetAfterPaid({ transId })
  const MutationAppleMember = CoreHookMenu.useApplyMember()
  const SnapshotMenuDineIn = CoreHookMenu.useListDineInMenu({
    outletCode: branchCode,
    companyCode: companyCode,
    dataTransId: transId,
    isFetch: true
  })
  const VisitPurpose = useMemo(() => SnapshotMenuDineIn?.data?.data || [], [SnapshotMenuDineIn?.data?.data])

  const [phoneCode, setPhoneCode] = useState('+62')
  const phoneNumber = localStorage.getItem('fooma_resto_phone_number')?.toString()
  const [isCountryCodesVisible, setIsCountryCodesVisible] = useState(false)
  const [detailTransaction, setDetailTransaction] = useState<boolean>(false)
  const [snackbarVisible, setSnackbarVisible] = useState<boolean>(false)
  const isSuccessSilent = CoreUtilsCookies.getCookie('isSuccessSilentRegis')
  const retryDelay = 5000 // Delay dalam milidetik sebelum mencoba kembali setelah kegagalan
  const [retryCount, setRetryCount] = useState(0)
  const retryLimit = 10 // Jumlah maksimal percobaan

  const loading = MutationEBill.isLoading
  const success = MutationEBill.isSuccess

  const showEbillModal = loading || success
  const disabledButton = phoneNumber === ''

  const openSnackbar = () => setSnackbarVisible(true)
  const closeSnackbar = (_: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === 'clickaway') {
      return
    }
    setSnackbarVisible(false)
  }

  const onSendEbill = () => {
    MutationEBill.mutate(
      { mobilePhoneNumber: `${phoneCode}${phoneNumber}`, transId },
      {
        onSuccess() {
          setTimeout(() => {
            router.push({ pathname: `/${baseUrl}/feedback`, query: { cartId } })
          }, 2000)
        }
      }
    )
  }

  const onHandleDownload = () => {
    SnapshotDownloadTransaction.mutate(
      { transId },
      {
        onSuccess(response: any) {
          const salesNum = dataOrderDetail?.orderNo || 'defaultFileName'
          const pdfData = response?.data
          const byteCharacters = atob(pdfData)
          const byteArray = new Uint8Array(byteCharacters.length)
          for (let i = 0; i < byteCharacters.length; i++) {
            byteArray[i] = byteCharacters.charCodeAt(i)
          }
          const blob = new Blob([byteArray], { type: 'application/pdf' })
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = salesNum + '.pdf'
          a.click()
          URL.revokeObjectURL(url)
          openSnackbar()
        }
      }
    )
  }

  useEffect(() => {
    if (QueryAfterPayment?.data?.data?.canSeeDigitalReceipt === false) {
      router.push(
        {
          pathname: baseUrl + navigation.CLOSE_ORDER
        },
        undefined,
        { shallow: true }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [QueryAfterPayment?.data?.data?.canSeeDigitalReceipt, QueryAfterPayment?.data?.data?.phoneNumber])

  // Snapshot
  useEffect(() => {
    if (cartId) {
      SnapshotDetailCart.mutate(
        {
          cartId
        },
        {
          onSuccess(response: any) {
            setDataDetailCart(response?.data || {})
          }
        }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartId])

  useEffect(() => {
    if (cartId) {
      SnapshotGetPotencyCoin.mutate(
        {
          cartId: cartId
        },
        {
          onSuccess(response: any) {
            setPotencyCoin(response?.data?.potensiCoin || 0)
          }
        }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartId])

  useEffect(() => {
    if (cartId) {
      SnapshotGetMyOrderDetail.mutate(cartId, {
        onSuccess(response: any) {
          setDataOrderDetail(response?.data || {})
        }
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartId])

  const attemptMutation = useCallback(() => {
    if (retryCount < retryLimit) {
      if (phoneNumber) {
        MutationAppleMember.mutate(
          {
            transId: transId,
            phoneNumber: phoneNumber,
            companyCode: CoreUtilsCookies.getCookie('companyCode'),
            outletCode: CoreUtilsCookies.getCookie('branchCode')
          },
          {
            onSuccess: () => {
              CoreUtilsCookies.setCookie('isSuccessSilentRegis', 'true')
            },
            onError: (error: any) => {
              if (error?.response?.data?.message == 'CART_COMPLETED') {
                CoreUtilsCookies.setCookie('isSuccessSilentRegis', 'true')
              } else {
                setTimeout(() => {
                  setRetryCount(retryCount + 1)
                }, retryDelay)
              }
            }
          }
        )
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transId, isSuccessSilent, phoneNumber, retryCount])

  useEffect(() => {
    if (isSuccessSilent !== 'true') {
      attemptMutation()
    }
  }, [isSuccessSilent, attemptMutation])

  function formatPhoneNumber(phoneNumber: any) {
    let formattedPhoneNumber = `${phoneNumber?.slice(0, 3)} ${phoneNumber}`

    const firstThreeDigits = phoneNumber?.slice(0, 3)
    const remainingDigits = phoneNumber?.slice(3)

    if (remainingDigits?.length === 9) {
      formattedPhoneNumber = `${firstThreeDigits} ${remainingDigits?.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3')}`
    } else if (remainingDigits?.length === 10) {
      formattedPhoneNumber = `${firstThreeDigits} ${remainingDigits?.replace(/(\d{3})(\d{4})(\d{3})/, '$1 $2 $3')}`
    } else if (remainingDigits?.length === 11) {
      formattedPhoneNumber = `${firstThreeDigits} ${remainingDigits?.replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3')}`
    } else if (remainingDigits?.length > 5 && remainingDigits.length < 9) {
      formattedPhoneNumber = `${firstThreeDigits} ${remainingDigits?.replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3')}`
    } else if (remainingDigits?.length > 11) {
      formattedPhoneNumber = `${firstThreeDigits} ${remainingDigits}`
    }

    return formattedPhoneNumber
  }

  const renderDetail = useMemo(() => {
    return (
      <Modal open={detailTransaction} style={{ overflow: 'scroll', background: 'rgba(6, 13, 44, 1)' }}>
        <div>
          <div className='fixed items-center w-full py-5 text-center' style={{ background: 'rgba(6, 13, 44, 1)' }}>
            <COMPONENT.TextLL variant='white/80' type='bold'>
              Detail Transaction
            </COMPONENT.TextLL>
            <div
              role='button'
              onClick={() => {
                setDetailTransaction(false)
              }}
              className='fixed z-50 flex justify-end w-full px-5 top-5'
            >
              <div className='z-50 grid rounded-full w-11 place-content-center aspect-square bg-white-20'>
                <Image src={SVG.Close} alt='' width={24} height={24} />
              </div>
            </div>
          </div>
          <COMPONENT.CardContainer
            className='flex flex-col w-full p-5 pt-20 space-y-3 '
            style={{ background: 'rgba(6, 13, 44, 1)' }}
          >
            {!dataOrderDetail?.phoneNumber ? null : (
              <COMPONENT.CardContainer onClick={() => {}}>
                <div className='flex items-center justify-between p-5'>
                  <div className='flex items-center space-x-4'>
                    <div>
                      {dataOrderDetail?.phoneNumber && dataOrderDetail?.phoneNumber?.length < 6 ? (
                        <>
                          <COMPONENT.TextM variant='white/80' type='medium'>
                            Fooma member
                          </COMPONENT.TextM>
                        </>
                      ) : (
                        <>
                          <COMPONENT.TextM variant='white/80' type='regular'>
                            Fooma member
                          </COMPONENT.TextM>
                          <COMPONENT.TextL variant='white/100' type='bold'>
                            {dataOrderDetail?.phoneNumber
                              ? formatPhoneNumber(`+${dataOrderDetail?.phoneNumber?.replace(/\++/g, '')}`)
                              : '-'}
                          </COMPONENT.TextL>
                        </>
                      )}
                    </div>
                  </div>

                  <COMPONENT.Button
                    variant='primary'
                    size='download'
                    label='See history'
                    onClick={() => {
                      window.open(`${urlSeeHistory}`, '_blank')
                    }}
                  />
                </div>
              </COMPONENT.CardContainer>
            )}
            <div className='px-5 py-4 bg-white-5 rounded-xl'>
              <div className='flex justify-between mb-5 border-white-12'>
                <div className='w-4/5 px-2 '>
                  <div>
                    <COMPONENT.TextLL variant='white/100' type='bold'>
                      {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataOrderDetail?.paymentTotal?.toString() || '0')}`}
                    </COMPONENT.TextLL>
                    <COMPONENT.TextS variant='white/50' type='regular'>
                      {moment(dataOrderDetail?.orderDate).format('DD MMM YYYY HH:mm')} WIB
                    </COMPONENT.TextS>
                  </div>
                </div>
                <div className='flex flex-col items-center justify-center'>
                  <COMPONENT.RibbonPaymentSuccess />
                </div>
              </div>
              <div className='border-b border-dashed border-white-12'>
                <div className='flex flex-col px-3 py-2 mb-5 bg-white-12 rounded-xl w-5/5'>
                  <COMPONENT.TextXS variant='white/50' type='regular'>
                    Recipient
                  </COMPONENT.TextXS>
                  <COMPONENT.TextS variant='white/80' type='regular'>
                    {dataDetailCart?.cart?.outletName}
                  </COMPONENT.TextS>
                </div>
              </div>
              <div className='grid grid-cols-1 gap-2 mt-5'>
                <div className='flex justify-between'>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    Order No
                  </COMPONENT.TextS>
                  <COMPONENT.TextS variant='white/100' type='medium'>
                    {dataOrderDetail?.orderNo}
                  </COMPONENT.TextS>
                </div>
                <div className='flex justify-between'>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    No. of pax
                  </COMPONENT.TextS>
                  <COMPONENT.TextS variant='white/100' type='medium'>
                    {dataOrderDetail?.pax}
                  </COMPONENT.TextS>
                </div>
                <div className='flex justify-between'>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    Order Date
                  </COMPONENT.TextS>
                  <COMPONENT.TextS variant='white/100' type='medium'>
                    {moment(dataOrderDetail?.orderDate).format('DD MMM YYYY')}
                  </COMPONENT.TextS>
                </div>
                {dataOrderDetail?.earningCoin !== 0 && (
                  <div className='flex justify-between'>
                    <COMPONENT.TextS variant='white/50' type='regular'>
                      Coin Earned
                    </COMPONENT.TextS>
                    <COMPONENT.TextS variant='dandelion/400' type='medium'>
                      {VisitPurpose?.visitPurpose !== 'dineIn'
                        ? 0
                        : `+${CoreUtilsNumbro.default.formatCurrency(dataOrderDetail?.earningCoin?.toString() || '0')}`}
                    </COMPONENT.TextS>
                  </div>
                )}
                <div className='flex justify-between'>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    Payment Method
                  </COMPONENT.TextS>
                  <COMPONENT.TextS variant='white/80' type='medium'>
                    {`${capitalize(dataOrderDetail?.paymentMethod) ?? '-'}`}
                  </COMPONENT.TextS>
                </div>
                {dataOrderDetail?.paymentTotal !== 0 &&
                  dataOrderDetail?.paymentMethodOnly?.toLowerCase() !== 'coin' && (
                    <div className='flex justify-between'>
                      <COMPONENT.TextS variant='white/50' type='regular'>
                        {`${capitalize(dataOrderDetail?.paymentMethodOnly) ?? '-'} Amount`}
                      </COMPONENT.TextS>
                      <COMPONENT.TextS variant='white/80' type='medium'>
                        {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataOrderDetail?.amountPaid?.toString() || '0')}`}
                      </COMPONENT.TextS>
                    </div>
                  )}
                <div className='flex justify-between'>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    Coin Amount
                  </COMPONENT.TextS>
                  <COMPONENT.TextS variant='white/80' type='medium'>
                    {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataOrderDetail?.amountCoinUsed?.toString() || '0')}`}
                  </COMPONENT.TextS>
                </div>
              </div>
            </div>
            <div className='px-5 py-4 bg-white-5 rounded-xl'>
              <div>
                <div className='py-4 space-y-1 border-b border-dashed border-white-12'>
                  <div className='flex justify-between'>
                    <COMPONENT.TextS variant='white/50' type='regular'>
                      Subtotal
                    </COMPONENT.TextS>
                    <COMPONENT.TextS variant='white/100' type='regular'>
                      {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataOrderDetail?.subTotal?.toString() || '0')}`}
                    </COMPONENT.TextS>
                  </div>
                  <div className='flex justify-between'>
                    <COMPONENT.TextS variant='white/50' type='regular'>
                      Service and other fees
                    </COMPONENT.TextS>
                    <COMPONENT.TextS variant='white/100' type='regular'>
                      {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataOrderDetail?.service?.toString() || '0')}`}
                    </COMPONENT.TextS>
                  </div>
                  <div className='flex justify-between'>
                    <COMPONENT.TextS variant='white/50' type='regular'>
                      Tax
                    </COMPONENT.TextS>
                    <COMPONENT.TextS variant='white/100' type='regular'>
                      {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataOrderDetail?.tax?.toString() || '0')}`}
                    </COMPONENT.TextS>
                  </div>
                  <div className='flex justify-between'>
                    <COMPONENT.TextS variant='radical-red/600' type='regular'>
                      Discount & Promo
                    </COMPONENT.TextS>
                    <COMPONENT.TextS variant='radical-red/600' type='bold'>
                      {`- Rp ${CoreUtilsNumbro.default.formatCurrency(dataOrderDetail?.promo?.toString() || '0')}`}
                    </COMPONENT.TextS>
                  </div>
                </div>
                <div className='flex justify-between py-5'>
                  <COMPONENT.TextL variant='white/50' type='regular'>
                    Total order
                  </COMPONENT.TextL>
                  <COMPONENT.TextL variant='white/100' type='bold'>
                    {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataOrderDetail?.paymentTotal?.toString() || '0')}`}
                  </COMPONENT.TextL>
                </div>
              </div>
            </div>
            <div className='py-4 bg-white-5 rounded-xl'>
              <div className='px-5 mt-4 mb-6'>
                <COMPONENT.CardOrderSummary
                  orderList={dataOrderDetail?.responseMyOrderItemOASs}
                  expand={true}
                  setExpand={() => {}}
                  isDetail={true}
                />
              </div>
            </div>
          </COMPONENT.CardContainer>
          <div
            className='fixed bottom-0 flex items-center justify-center px-10 py-6 transform -translate-x-1/2 left-1/2'
            onClick={() => {
              onHandleDownload()
            }}
          >
            <div>
              <div className='flex flex-col items-center justify-center py-4 space-y-1 px-7'>
                <div className='flex flex-none justify-center items-center w-[162px] gap-1 mt-1 rounded-3xl px-3 py-1 bg-red-monza-alpha-channel-100'>
                  <Image src={SVG.Download} alt='' width={25} height={25} />
                  <button>
                    <COMPONENT.TextS variant='white/100' type='regular'>
                      Download Receipt
                    </COMPONENT.TextS>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    detailTransaction,
    dataDetailCart?.cart?.order?.createdAt,
    dataDetailCart?.cart?.order?.salesNum,
    dataOrderDetail?.orderNo,
    dataDetailCart?.cart?.order?.paxTotal,
    dataDetailCart?.cart?.order?.updatedAt,
    dataDetailCart?.cart?.outletName,
    dataDetailCart?.cart?.paymentMethodOnly,
    dataDetailCart?.cart?.paymentMethod,
    dataDetailCart?.cart?.priceTotal,
    dataDetailCart?.cart?.amountCoinUsed,
    dataDetailCart?.cartItems,
    dataOrderDetail?.earningCoin,
    dataOrderDetail?.totalOrder,
    dataOrderDetail?.amountPaid,
    dataOrderDetail?.subtotal,
    dataOrderDetail?.serviceOtherFees,
    dataOrderDetail?.tax,
    potencyCoin,
    transId
  ])

  return (
    <>
      <Snackbar
        sx={{
          left: 0,
          right: 0,
          position: 'fixed',
          display: 'flex',
          marginBottom: '100px',
          justifyContent: 'center'
        }}
        open={snackbarVisible}
        autoHideDuration={3000}
        onClose={closeSnackbar}
      >
        <Alert
          color='success'
          icon={null}
          onClose={closeSnackbar}
          severity='success'
          sx={{
            width: '100%',
            maxWidth: '210px',
            background: '#22C391',
            color: '#FFFFFF',
            borderRadius: '12px',
            svg: { display: 'none' },
            padding: '0'
          }}
        >
          File downloaded
        </Alert>
      </Snackbar>
      <Modal open={showEbillModal}>
        <div className='flex items-center justify-center h-full p-5 bg-black-80'>
          <div
            className='flex flex-col items-center w-full p-5 space-y-5 text-center bg-white-5 rounded-2xl'
            style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(32px)' }}
          >
            <Image alt='sending-ebill' src={loading ? SVG.Loading : SVG.Send} />
            <COMPONENT.TextLL variant='white/80' type='bold'>
              {loading ? 'Sending e-Bill' : success ? 'e-Bill has been sent' : null}
            </COMPONENT.TextLL>
            <COMPONENT.TextM variant='white/50' type='regular'>
              {loading
                ? 'Please do not close or refresh this page'
                : success
                ? 'your coins available to use for your first transact in Fooma App'
                : null}
            </COMPONENT.TextM>
          </div>
        </div>
      </Modal>
      {renderDetail}
      <COMPONENT.BaseContainer className='flex flex-col px-5 py-6 space-y-5'>
        <div className='flex flex-col items-center space-y-1'>
          <Image alt='payment-cashier' src={SVG.CheckedWithPulse} />
          <div className='text-center'>
            <COMPONENT.TextLL variant='scl-green/100' type='medium'>
              Payment Success
            </COMPONENT.TextLL>
          </div>
          <div className='text-center'>
            <div className='text-4xl font-bold text-white-100'>
              {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataOrderDetail?.paymentTotal?.toString() || '0')}`}
            </div>
            <COMPONENT.TextM variant='white/50' type='regular'>
              {moment(dataOrderDetail?.orderDate).format('DD MMM YYYY HH:mm')} WIB
            </COMPONENT.TextM>
            <COMPONENT.TextM variant='white/50' type='regular' className='flex space-x-1'>
              <span>Available coins to claim</span> <Image alt='coin' src={SVG.CoinNew} width={16} height={16} />
              <span>
                {VisitPurpose?.visitPurpose !== 'dineIn'
                  ? 0
                  : `+${CoreUtilsNumbro.default.formatCurrency(dataOrderDetail?.earningCoin?.toString() || '0')}`}
              </span>
            </COMPONENT.TextM>
          </div>
          <div className='flex flex-col items-center space-y-2' onClick={() => setDetailTransaction(true)}>
            <div className='rotate-180'>
              <Image alt='arrow-top' src={SVG.ChevronDown} width={16} height={16} />
            </div>
            <COMPONENT.TextM variant='white/100' type='bold'>
              Detail Transaction
            </COMPONENT.TextM>
          </div>
        </div>

        <div
          className='fixed bottom-0 flex items-center justify-center px-10 py-6 transform -translate-x-1/2 left-1/2'
          onClick={() => {
            onHandleDownload()
          }}
        >
          <div>
            <div className='flex flex-col items-center justify-center py-4 space-y-1 px-7'>
              <div className='flex flex-none justify-center items-center w-[162px] gap-1 mt-1 rounded-3xl px-3 py-1 bg-red-monza-alpha-channel-100'>
                <Image src={SVG.Download} alt='' width={25} height={25} />
                <button>
                  <COMPONENT.TextS variant='white/100' type='regular'>
                    Download Receipt
                  </COMPONENT.TextS>
                </button>
              </div>
            </div>
          </div>
        </div>
      </COMPONENT.BaseContainer>
    </>
  )
}

export default PaymentSuccess
