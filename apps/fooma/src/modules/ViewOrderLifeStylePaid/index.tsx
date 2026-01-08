import { useEffect, useMemo, useState } from 'react'
import * as COMPONENT from '@components/index'
import { useRouter } from 'next/router'
import { CoreHookMenu } from '@fooma/menu'
import { CoreUtilsNumbro } from '@fooma/utils'
import { Alert, Snackbar } from '@mui/material'
import Image from 'next/image'
import * as SVG from '@configs/Svgs'
import { navigation, urlSeeHistory } from '@utils/constants'
import moment from 'moment'
import { capitalize } from 'lodash'

type PageProps = {
  baseUrl: string
  cartId: any
  branchCode: string
  transId: string
  companyCode: string
  outletId: number
}

const ViewOrder = ({ baseUrl, companyCode, branchCode, transId }: PageProps) => {
  const router = useRouter()

  const [dataDetailCart, setDataDetailCart] = useState<any>({})

  const SnapshotDetailCart = CoreHookMenu.useGetDetailCart()

  const SnapshotGetMyOrderDetail = CoreHookMenu.useGetMyOrderDetail()
  const SnapshotDownloadTransaction = CoreHookMenu.useDownloadTransaction()

  const [scrollWidth, setscrollWidth] = useState<number>(0)

  const [expandOrderList, setExpandOrderList] = useState(false)
  const SnapshotMenuDineIn = CoreHookMenu.useListDineInMenu({
    outletCode: branchCode,
    companyCode: companyCode,
    dataTransId: transId,
    isFetch: true
  })
  const VisitPurpose = useMemo(() => SnapshotMenuDineIn?.data?.data || [], [SnapshotMenuDineIn?.data?.data])
  const [dataOrderDetail, setDataOrderDetail] = useState<any>({})
  const [snackbarVisible, setSnackbarVisible] = useState<boolean>(false)
  const QueryAfterPayment = CoreHookMenu.useGetAfterPaid({ transId })

  const cartId = localStorage.getItem('fooma_cart_id')?.toString()
  const phoneNumber = localStorage.getItem('fooma_phone_number')?.toString()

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

  // Will Mount
  useEffect(() => {
    const updateScrollDirection = () => {
      setscrollWidth(window.pageYOffset)
    }

    window.addEventListener('scroll', updateScrollDirection) // add event listener

    return () => {
      window.removeEventListener('scroll', updateScrollDirection) // clean up
    }
  }, [scrollWidth])

  const openSnackbar = () => setSnackbarVisible(true)
  const closeSnackbar = (_: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === 'clickaway') {
      return
    }
    setSnackbarVisible(false)
  }

  const onHandleDownload = () => {
    SnapshotDownloadTransaction.mutate(
      { transId },
      {
        onSuccess(response: any) {
          const salesNum = dataDetailCart?.cart?.order?.salesNum || 'defaultFileName'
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

  return (
    <>
      <COMPONENT.BaseContainer className='pt-5 pb-32'>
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
              maxWidth: '138px',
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
        {/* <COMPONENT.Promo203040 classNames='my-4' /> */}
        {/* Card Payment */}
        <div className='px-5 mt-4'>
          <COMPONENT.CardContainer onClick={() => {}}>
            <div className='flex items-center justify-between p-5'>
              <div className='flex items-center space-x-4'>
                <div>
                  {phoneNumber && phoneNumber.length < 6 ? (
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
                        {formatPhoneNumber(
                          phoneNumber ?? dataOrderDetail?.phoneNumber
                            ? `+${dataOrderDetail?.phoneNumber?.replace(/\+/g, '')}`
                            : '-'
                        )}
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
        </div>
        {/* Card order */})
        <div className='px-5 mt-5'>
          <COMPONENT.CardContainer>
            <div className='flex items-center justify-between p-5'>
              <div className='flex items-center w-4/5 gap-4'>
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

            <div className='z-50 w-full max-w-md p-5 py-6 border-b border-dashed border-white-12'>
              <COMPONENT.CardContainer onClick={() => {}}>
                <div className='flex items-center justify-between w-full max-w-md'>
                  <div className='flex items-center justify-between p-5'>
                    <div className='flex items-center space-x-4'>
                      <div>
                        <COMPONENT.TextM variant='white/50' type='medium'>
                          Receipt
                        </COMPONENT.TextM>
                        <COMPONENT.TextM variant='white/80' type='regular'>
                          {dataOrderDetail?.outletName}
                        </COMPONENT.TextM>
                      </div>
                    </div>
                  </div>
                </div>
              </COMPONENT.CardContainer>
            </div>
            <div className='p-5'>
              <div className='grid grid-cols-1 gap-2'>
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
                  <COMPONENT.TextS variant='white/100' type='medium'>
                    {dataOrderDetail?.paymentMethod}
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
          </COMPONENT.CardContainer>
        </div>
        <div className='px-5 mt-4'>
          <COMPONENT.CardContainer>
            <div>
              <div className='px-5 py-4 space-y-1 border-b border-dashed border-white-12'>
                <div className='flex justify-between'>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    Subtotal
                  </COMPONENT.TextS>
                  <COMPONENT.TextS variant='white/100' type='bold'>
                    {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataOrderDetail?.subTotal?.toString() || '0')}`}
                  </COMPONENT.TextS>
                </div>
                <div className='flex justify-between'>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    Service and other fees
                  </COMPONENT.TextS>
                  <COMPONENT.TextS variant='white/100' type='bold'>
                    {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataOrderDetail?.service?.toString() || '0')}`}
                  </COMPONENT.TextS>
                </div>
                <div className='flex justify-between'>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    Tax
                  </COMPONENT.TextS>
                  <COMPONENT.TextS variant='white/100' type='bold'>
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
              <div className='flex justify-between p-5'>
                <COMPONENT.TextL variant='white/50' type='regular'>
                  Total order
                </COMPONENT.TextL>
                <COMPONENT.TextL variant='white/100' type='bold'>
                  {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataOrderDetail?.paymentTotal?.toString() || '0')}`}
                </COMPONENT.TextL>
              </div>
            </div>
          </COMPONENT.CardContainer>
        </div>
        {/* Card Summary */}
        <div className='px-5 mt-4'>
          <COMPONENT.CardBillSummary
            orderList={dataOrderDetail?.responseMyOrderItemOASs}
            expand={expandOrderList}
            setExpand={setExpandOrderList}
          />
        </div>
        <div
          className='fixed bottom-0 flex items-center justify-center px-10 py-6 transform -translate-x-1/2 left-1/2'
          onClick={() => {
            onHandleDownload()
          }}
        >
          <div>
            <div className='flex flex-col items-center justify-center py-4 space-y-1 px-7'>
              <div className='flex flex-none justify-center items-center w-[122px] gap-1 mt-1 rounded-3xl px-3 py-1 bg-red-monza-alpha-channel-100'>
                <Image src={SVG.Download} alt='' width={25} height={25} />
                <button>
                  <COMPONENT.TextS variant='white/100' type='regular'>
                    Download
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

export default ViewOrder
