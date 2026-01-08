import { useCallback, useEffect, useMemo, useState } from 'react'
import clsx from 'classnames'
import Image from 'next/image'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import { useRouter } from 'next/router'
import { CoreHookMenu } from '@fooma/menu'
import { CoreUtilsCookies, CoreUtilsNumbro } from '@fooma/utils'
import { formatData } from '@utils/commons'
import { navigation, url_survey } from '@utils/constants'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import { logEvent } from '@utils/gtag'

import CustomModal from './CustomModal'
import { PaymentProps } from './types'

type PageProps = {
  baseUrl: string
  cartId: any
  branchCode: string
  transId: string
  companyCode: string
}

const ViewOrder = ({ baseUrl, cartId, companyCode, branchCode, transId }: PageProps) => {
  const router = useRouter()

  const [dataCountryCodes, setDataCountryCodes] = useState<any>([])
  const [dataDetailCart, setDataDetailCart] = useState<any>({})
  const [dataListPayment, setDataListPayment] = useState<any>([])
  const [dataPriceTotal, setDataPriceTotal] = useState<any>({})
  const [potencyCoin, setPotencyCoin] = useState<number>(0)

  const SnapshotCountryCodes = CoreHookMenu.useGetCountryCodes()
  const SnapshotDetailCart = CoreHookMenu.useGetDetailCart()
  const SnapshotGetPotencyCoin = CoreHookMenu.useGetPotencyCoin()
  const SnapshotListPayment = CoreHookMenu.useGetListPayment()
  const SnapshotPriceTotal = CoreHookMenu.useCalculatePriceTotal()
  const SnapshotStatusTransId = CoreHookMenu.useGetStatusTransId()
  const MutationOrderPayment = CoreHookMenu.useOrderPayment()
  const MutationAppleMember = CoreHookMenu.useApplyMember()
  const SnapshotMenuDineIn = CoreHookMenu.useListDineInMenu({
    outletCode: branchCode,
    companyCode: companyCode,
    dataTransId: transId,
    isFetch: true
  })
  const VisitPurpose = useMemo(() => SnapshotMenuDineIn?.data?.data || [], [SnapshotMenuDineIn?.data?.data])
  const SnapshotGetGuestQuestion = CoreHookMenu.useGetGuestQuestion()

  const [scrollWidth, setscrollWidth] = useState<number>(0)
  const [showPaymentList, setShowPaymentList] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState<PaymentProps>({
    externalId: null,
    src: SVG.SelectPaymentIcon,
    value: ''
  })
  const [expandOrderList, setExpandOrderList] = useState(false)

  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [phoneCode, setPhoneCode] = useState('+62')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [snackbarVisible, setSnackbarVisible] = useState(false)
  const [isCountryCodesVisible, setIsCountryCodesVisible] = useState(false)
  const [phoneNumbers, setPhoneNumbers] = useState('')
  const [isSyncSilentRegist, setSyncSilentRegist] = useState(false)
  const isSuccessSilent = CoreUtilsCookies.getCookie('isSuccessSilentRegis')
  const isSkipNPSResto = CoreUtilsCookies.getCookie('isSkipNPSResto')
  const [isSkip, setIsSkip] = useState<boolean>(false)
  const [isSurvey, setIsSurvey] = useState<boolean>(false)
  const [isSurveyDetected, setIsSurveyDetected] = useState<boolean>(false)

  const retryDelay = 5000 // Delay dalam milidetik sebelum mencoba kembali setelah kegagalan
  const [retryCount, setRetryCount] = useState(0)
  const retryLimit = 10 // Jumlah maksimal percobaan

  const closePaymentList = () => setShowPaymentList(false)
  const openPaymentModal = () => setShowPaymentList(true)

  const onSelectPayment = (payment: PaymentProps) => {
    closePaymentList()
    setSelectedPayment(payment)
    openSnackbar()
  }

  // Snapshot
  useEffect(() => {
    SnapshotCountryCodes.mutate(undefined as void, {
      onSuccess(response: any) {
        setDataCountryCodes(response?.data?.data || [])
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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
      SnapshotPriceTotal.mutate(
        {
          cartId,
          useCoin: false,
          voucherProgramIds: []
        },
        {
          onSuccess(response: any) {
            setDataPriceTotal(response?.data || {})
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
    if (branchCode) {
      SnapshotListPayment.mutate(
        {
          outletCode: branchCode
        },
        {
          onSuccess(response: any) {
            setDataListPayment(response?.data || [])
          }
        }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [branchCode])

  useEffect(() => {
    if (companyCode && transId) {
      SnapshotStatusTransId.mutate(
        {
          companyCode,
          transId
        },
        {
          onSuccess(response: any) {
            if (response?.data?.isClosed) {
              router.push(
                {
                  pathname: baseUrl + navigation.CLOSE_ORDER
                },
                undefined,
                { shallow: true }
              )
            } else if (response?.data?.isPaid) {
              router.push(
                {
                  pathname: baseUrl + navigation.PAYMENT_SUCCESS,
                  query: { cartId: response?.data?.completedCartId }
                },
                undefined,
                { shallow: true }
              )
            }
          },
          onError(error: any) {
            if (
              error?.response?.data?.message === 'NO_LONGER_OR_INVALID_TRANS_ID' ||
              error?.response?.data?.message === 'NOT_YET_CONFIGURED'
            ) {
              router.push(
                {
                  pathname: baseUrl + navigation.CLOSE_ORDER
                },
                undefined,
                { shallow: true }
              )
            }
          }
        }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [companyCode, transId])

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

  const attemptMutation = useCallback(() => {
    if (phoneNumbers?.length > 6) {
      if (retryCount < retryLimit) {
        MutationAppleMember.mutate(
          {
            transId: transId,
            phoneNumber: phoneNumbers?.length > 6 ? phoneNumbers : dataDetailCart?.cart?.phoneNumber,
            companyCode: companyCode,
            outletCode: branchCode
          },
          {
            onSuccess: () => {
              setSyncSilentRegist(false)
              CoreUtilsCookies.setCookie('isSuccessSilentRegis', 'true')
            },
            onError: () => {
              // Jika ada kesalahan, tambahkan penundaan sebelum mencoba lagi
              setTimeout(() => {
                setRetryCount(retryCount + 1) // Tambahkan 1 ke retryCount
              }, retryDelay)
            }
          }
        )
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [branchCode, companyCode, transId, isSyncSilentRegist, isSuccessSilent, phoneNumbers, retryCount])

  useEffect(() => {
    if (isSyncSilentRegist && isSuccessSilent !== 'true') {
      attemptMutation()
    }
  }, [isSyncSilentRegist, isSuccessSilent, attemptMutation])

  useEffect(() => {
    SnapshotGetGuestQuestion.mutate(
      { companyCode, outletCode: branchCode, transId },
      {
        onSuccess(response: any) {
          if (response?.data?.totalDataQuestionResponse > 0) {
            setIsSkip(false)
            setIsSurvey(false)
            setIsSurveyDetected(true)
          } else {
            setIsSkip(true)
            setIsSurveyDetected(false)
          }
        },
        onError(error: any) {
          if (error?.response?.data?.message === 'SALES_NUM_ALREADY_EXIST') {
            setIsSkip(true)
            setIsSurvey(true)
            setIsSurveyDetected(true)
          }
        }
      }
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [branchCode])

  const onPayNow = () => {
    setSyncSilentRegist(true)
    if (selectedPayment.externalId === 'pay-at-cashier') {
      logEvent('add_payment_info', {
        payment_type: 'Pay At Cashier',
        items: dataDetailCart?.cartItems?.map((item: any) => ({
          item_id: item.id,
          item_name: item.productName,
          price: item.showPrice,
          quantity: item.qty
        }))
      })
      return router.push(
        {
          pathname: `/${baseUrl}/waiting-cashier-payment`,
          query: { cartId }
        },
        undefined,
        { shallow: true }
      )
    }
    setShowPaymentModal(true)
  }
  const closePaymentModal = () => setShowPaymentModal(false)
  const openSnackbar = () => setSnackbarVisible(true)
  const closeSnackbar = (_: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === 'clickaway') {
      return
    }
    setSnackbarVisible(false)
  }

  const pay = () => {
    MutationOrderPayment?.mutate(
      {
        phoneNumber: `${phoneCode}${phoneNumber}`.replace('+', ''),
        paymentMethodID: selectedPayment.externalId!,
        transId,
        useCoin: false,
        voucherProgramIds: []
      },
      {
        onSuccess(data: any) {
          logEvent('add_payment_info', {
            payment_type: selectedPayment.value,
            items: dataDetailCart?.cartItems?.map((item: any) => ({
              item_id: item.id,
              item_name: item.productName,
              price: item.showPrice,
              quantity: item.qty
            }))
          })
          setSyncSilentRegist(true)
          if (data) {
            localStorage.setItem('online_payment', 'redirecting_url')

            const pathname = `/${baseUrl}/waiting-online-payment`
            router.push(
              {
                pathname,
                query: { cartId, redirectUrl: data?.data?.redirectUrl, externalId: selectedPayment.externalId }
              },
              undefined,
              { shallow: true }
            )
          }
        }
      }
    )
  }

  const toOrderPage = () => {
    router.push(
      {
        pathname: `/${baseUrl}/order`,
        query: { cartId }
      },
      undefined,
      { shallow: true }
    )
  }

  const onChangePhoneNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    const regex = /^[0-9\b]+$/
    if (e.target.value === '' || regex.test(e.target.value)) {
      setPhoneNumber(e.target.value)
    }
  }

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
          Payment has been choosen
        </Alert>
      </Snackbar>
      {isSurveyDetected && (
        <COMPONENT.PopUpNPSResto
          isOpen={!isSkipNPSResto && !isSkip}
          transId={transId}
          companyCode={companyCode}
          branchCode={branchCode}
          cartId={cartId}
          actionClose={() => {
            setIsSkip(true)
            CoreUtilsCookies.setCookie('isSkipNPSResto', 'true')
          }}
        />
      )}
      <CustomModal.ShowPayment
        openCountryCodes={() => setIsCountryCodesVisible(true)}
        open={showPaymentModal}
        onClose={closePaymentModal}
        selectedPayment={selectedPayment}
        onChangePhoneNumber={onChangePhoneNumber}
        disabledPay={MutationOrderPayment.isLoading || !phoneNumber}
        pay={pay}
        phoneCode={phoneCode}
        phoneNumber={phoneNumber}
        loading={MutationOrderPayment.isLoading}
      >
        <CustomModal.CountryCodes
          open={isCountryCodesVisible}
          onChange={setPhoneCode}
          data={dataCountryCodes}
          onClose={() => setIsCountryCodesVisible(false)}
          value={phoneCode}
        />
      </CustomModal.ShowPayment>

      <CustomModal.PaymentList
        open={showPaymentList}
        closePaymentList={closePaymentList}
        onSelectPayment={onSelectPayment}
        selectedPayment={selectedPayment}
        totalOnlinePayment={dataListPayment && dataListPayment.length}
        payments={dataListPayment}
      />

      <COMPONENT.BaseContainer className='pb-32'>
        <COMPONENT.AlertDownload isScrolled={!!scrollWidth} />
        {/* Header */}
        <COMPONENT.PageHeader onBack={toOrderPage}>
          <div>
            <COMPONENT.TextL variant='white/100' type='bold'>
              Your Bill
            </COMPONENT.TextL>
            <COMPONENT.TextM variant='white/50' type='regular'>
              Dine in
            </COMPONENT.TextM>
          </div>
          <div className='w-max'>
            <COMPONENT.Button variant='outline' size='sm' label='+ Add More' onClick={toOrderPage} />
          </div>
        </COMPONENT.PageHeader>

        {/* <COMPONENT.Promo203040 classNames='my-4' /> */}
        {isSurveyDetected
          ? !isSurvey && (
              <div className='px-5 mt-2'>
                <COMPONENT.CardContainer>
                  <div>
                    <div className='flex flex-col items-center justify-center px-8 py-4 space-y-1'>
                      <div className='items-center justify-center py-5 text-center'>
                        <COMPONENT.TextM variant='white/100' type='regular'>
                          How was your experience? We would love to hear your feedback
                        </COMPONENT.TextM>
                      </div>
                      <a href={`${url_survey}${companyCode}/${branchCode}/${transId}/order?cartId=${cartId}`}>
                        <div className='flex flex-none justify-center items-center w-[168px] mt-1 gap-1 border border-white-100 rounded-3xl px-3 py-1'>
                          <Image src={SVG.GoSurvey} alt='' width={20} height={20} />
                          <button>
                            <COMPONENT.TextM variant='white/100' type='medium' className=''>
                              Let&apos;s Take Survey
                            </COMPONENT.TextM>
                          </button>
                        </div>
                      </a>
                    </div>
                  </div>
                </COMPONENT.CardContainer>
              </div>
            )
          : null}

        {/* Card Completed Survey */}
        {isSurveyDetected
          ? isSurvey && (
              <div className='px-5 mt-2'>
                <COMPONENT.CardContainer>
                  <div>
                    <div className='flex flex-col items-center justify-center px-3 py-4 space-y-1'>
                      <div className='items-center justify-center py-5 text-center'>
                        <COMPONENT.TextM variant='white/100' type='regular'>
                          You have completed the survey. Thank you for your feedback!
                        </COMPONENT.TextM>
                      </div>
                    </div>
                  </div>
                </COMPONENT.CardContainer>
              </div>
            )
          : null}

        {/* Card Table */}
        <div className='px-5 mt-2'>
          <COMPONENT.CardContainer>
            <div className='flex items-center justify-between p-5 border-b border-dashed border-white-12'>
              <div className='flex items-center w-4/5 gap-4'>
                <div className='relative grid flex-none w-12 rounded-full aspect-square bg-white-12 place-items-center'>
                  {dataDetailCart?.cart?.brandLogo && (
                    <Image alt='brand-logo' src={dataDetailCart?.cart?.brandLogo} layout='fill' />
                  )}
                </div>
                <div>
                  <COMPONENT.TextLL variant='white/100' type='bold'>
                    {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataPriceTotal?.totalOrder?.toString() || '0')}`}
                  </COMPONENT.TextLL>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    {dataDetailCart?.cart?.outletName}
                  </COMPONENT.TextS>
                </div>
              </div>
              <div className='flex flex-col items-center justify-center w-1/5 px-3 py-2 bg-white-12 rounded-xl'>
                <COMPONENT.TextXS variant='white/50' type='regular'>
                  Table
                </COMPONENT.TextXS>
                <COMPONENT.TextLL variant='white/100' type='bold'>
                  {dataDetailCart?.cart?.order?.tableName}
                </COMPONENT.TextLL>
              </div>
            </div>
            <div className='p-5'>
              <div className='grid grid-cols-1 gap-2'>
                <div className='flex justify-between'>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    Order No
                  </COMPONENT.TextS>
                  <COMPONENT.TextS variant='white/100' type='medium'>
                    {dataDetailCart?.cart?.order?.salesNum}
                  </COMPONENT.TextS>
                </div>
                <div className='flex justify-between'>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    No. of pax
                  </COMPONENT.TextS>
                  <COMPONENT.TextS variant='white/100' type='medium'>
                    {dataDetailCart?.cart?.order?.paxTotal}
                  </COMPONENT.TextS>
                </div>
                <div className='flex justify-between'>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    Order Date
                  </COMPONENT.TextS>
                  <COMPONENT.TextS variant='white/100' type='medium'>
                    {formatData(dataDetailCart?.cart?.order?.updatedAt)}
                  </COMPONENT.TextS>
                </div>
                <div className='flex justify-between'>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    Coin Earned
                  </COMPONENT.TextS>
                  <COMPONENT.TextS variant='dandelion/400' type='medium'>
                    {VisitPurpose?.visitPurpose !== 'dineIn'
                      ? 0
                      : `+${CoreUtilsNumbro.default.formatCurrency(potencyCoin?.toString() || '0')}`}
                  </COMPONENT.TextS>
                </div>
              </div>
            </div>
          </COMPONENT.CardContainer>
        </div>

        {/* Card Fooma Member */}
        {dataDetailCart?.cart?.phoneNumber && (
          <div className='px-5 mt-4'>
            <COMPONENT.CardPhoneNumber
              transId={transId}
              companyCode={companyCode}
              branchCode={branchCode}
              phoneNumbers={`+${dataDetailCart?.cart?.phoneNumber}`}
              setSyncSilentRegist={setSyncSilentRegist}
            />
          </div>
        )}

        {/* Card Summary */}

        <div className='px-5 mt-4'>
          <COMPONENT.CardBillSummary
            orderList={dataDetailCart?.cartItems}
            expand={expandOrderList}
            setExpand={setExpandOrderList}
          />
        </div>

        {/* Card Payment */}
        <div className='px-5 mt-4'>
          <COMPONENT.CardContainer
            onClick={openPaymentModal}
            className={clsx(selectedPayment.externalId === null && 'bg-[#FE1B6D]/10 border border-radical-red-600')}
          >
            <div className='flex items-center justify-between p-3'>
              <div className='flex items-center space-x-4'>
                <Image src={selectedPayment.src} alt='' width={32} height={32} />
                <div>
                  {selectedPayment.externalId === null ? (
                    <>
                      <COMPONENT.TextL variant='white/80' type='medium'>
                        Select Payment
                      </COMPONENT.TextL>
                      <COMPONENT.TextM variant='radical-red/600' type='regular'>
                        Select Your Payment
                      </COMPONENT.TextM>
                    </>
                  ) : (
                    <COMPONENT.TextL variant='white/100' type='regular'>
                      {selectedPayment.value}
                    </COMPONENT.TextL>
                  )}
                </div>
              </div>
              <Image src={SVG.ChevronRight} alt='' width={24} height={24} />
            </div>
          </COMPONENT.CardContainer>
        </div>

        {/* Card Phone Number */}
        {!dataDetailCart?.cart?.phoneNumber && (
          <div className='px-5 mt-4'>
            <COMPONENT.CardBillPhoneNumber
              phoneNumbers={`+${dataDetailCart?.cart?.phoneNumber}` ?? phoneNumbers}
              setPhoneNumbers={setPhoneNumbers}
              setSyncSilentRegist={setSyncSilentRegist}
            />
          </div>
        )}
        <div className='px-5 mt-4'>
          <COMPONENT.CardContainer>
            <div>
              <div className='px-5 py-4 space-y-1 border-b border-dashed border-white-12'>
                <div className='flex justify-between'>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    Subtotal
                  </COMPONENT.TextS>
                  <COMPONENT.TextS variant='white/100' type='regular'>
                    {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataPriceTotal?.subtotal?.toString() || '0')}`}
                  </COMPONENT.TextS>
                </div>
                <div className='flex justify-between'>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    Service and other fees
                  </COMPONENT.TextS>
                  <COMPONENT.TextS variant='white/100' type='regular'>
                    {`Rp ${CoreUtilsNumbro.default.formatCurrency(
                      dataPriceTotal?.serviceOtherFees?.toString() || '0'
                    )}`}
                  </COMPONENT.TextS>
                </div>
                <div className='flex justify-between'>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    Tax
                  </COMPONENT.TextS>
                  <COMPONENT.TextS variant='white/100' type='regular'>
                    {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataPriceTotal?.tax?.toString() || '0')}`}
                  </COMPONENT.TextS>
                </div>
              </div>
              <div className='flex justify-between p-5'>
                <COMPONENT.TextL variant='white/50' type='regular'>
                  Total order
                </COMPONENT.TextL>
                <COMPONENT.TextL variant='white/100' type='bold'>
                  {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataPriceTotal?.totalOrder?.toString() || '0')}`}
                </COMPONENT.TextL>
              </div>
            </div>
          </COMPONENT.CardContainer>
        </div>

        <div className='fixed bottom-0 z-50 w-full max-w-md bg-gradient-to-t from-[#060D2C]/100 via-[#060D2C]/100 to-[#060D2C]/0 py-6'>
          <div className='px-5'>
            <COMPONENT.Button
              iscentered='true'
              onClick={onPayNow}
              size='base'
              variant='primary'
              disabled={selectedPayment.externalId === null}
              label='Pay Now'
              righticon={<Image src={SVG.ChevronRight} alt='' width={24} height={24} />}
            />
          </div>
        </div>
      </COMPONENT.BaseContainer>
    </>
  )
}

export default ViewOrder
