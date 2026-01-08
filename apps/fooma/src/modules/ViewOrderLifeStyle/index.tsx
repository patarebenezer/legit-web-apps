import { useCallback, useEffect, useMemo, useState } from 'react'
import clsx from 'classnames'
import Image from 'next/image'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import { useRouter } from 'next/router'
import { CoreHookMenu } from '@fooma/menu'
import { CoreUtilsNumbro } from '@fooma/utils'
import { formatData, getBrowser } from '@utils/commons'
import { navigation, url_survey } from '@utils/constants'
import { CoreUtilsCookies } from '@fooma/utils'

import CustomModal from './CustomModal'
import { filter, head, size } from 'lodash'

type PageProps = {
  baseUrl: string
  cartId: any
  branchCode: string
  transId: string
  companyCode: string
  outletId: number
}

const ViewOrder = ({ baseUrl, companyCode, branchCode, transId, outletId }: PageProps) => {
  const router = useRouter()

  const [dataCountryCodes, setDataCountryCodes] = useState<any>([])
  const [dataDetailCart, setDataDetailCart] = useState<any>({})

  const [dataPriceTotal, setDataPriceTotal] = useState<any>({})
  const [potencyCoin, setPotencyCoin] = useState<number>(0)

  const SnapshotCountryCodes = CoreHookMenu.useGetCountryCodes()
  const SnapshotDetailCart = CoreHookMenu.useGetDetailCart()
  const SnapshotGetPotencyCoin = CoreHookMenu.useGetPotencyCoin()

  const SnapshotPriceTotal = CoreHookMenu.useCalculatePriceTotal()
  const SnapshotStatusTransId = CoreHookMenu.useGetStatusTransId()
  const MutationOrderPayment = CoreHookMenu.useOrderPayment()
  const MutationHangingData = CoreHookMenu.useHangingData()
  const MutationSyncOrder = CoreHookMenu.useSyncOrder()

  const MutationAppleMember = CoreHookMenu.useApplyMember()

  const [scrollWidth, setscrollWidth] = useState<number>(0)

  const [expandOrderList, setExpandOrderList] = useState(false)

  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [phoneCode, setPhoneCode] = useState('+62')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [isCountryCodesVisible, setIsCountryCodesVisible] = useState(false)
  const [cartId, setCartId] = useState('')
  const [isNotPayment, setIsNotPayment] = useState(false)
  const [isSyncOrder, setSyncOrder] = useState(false)
  const [isCheckPayment, setCheckPayment] = useState(false)
  const [isSkip, setIsSkip] = useState<boolean>(false)
  const isSkipLifestyle = CoreUtilsCookies.getCookie('isSkipLifestyle')

  const [isSyncSilentRegist, setSyncSilentRegist] = useState(false)
  const retryDelay = 5000 // Delay dalam milidetik sebelum mencoba kembali setelah kegagalan
  const [retryCount, setRetryCount] = useState(0)
  const retryLimit = 10 // Jumlah maksimal percobaan

  const QueryCashierPaymentStatus = CoreHookMenu.useGetCashierPaymentStatus(transId, isSyncOrder)
  const QueryAfterPayment = CoreHookMenu.useGetAfterPaid({ transId })

  function formatPhoneNumber(phoneCode: string, phoneNumber: string) {
    let formattedPhoneNumber = `${phoneCode} ${phoneNumber}`

    if (phoneNumber.length === 9) {
      formattedPhoneNumber = `${phoneCode} ${phoneNumber.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3')}`
    } else if (phoneNumber.length === 10) {
      formattedPhoneNumber = `${phoneCode} ${phoneNumber.replace(/(\d{3})(\d{4})(\d{3})/, '$1 $2 $3')}`
    } else if (phoneNumber.length === 11) {
      formattedPhoneNumber = `${phoneCode} ${phoneNumber.replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3')}`
    } else if (phoneNumber.length > 5 && phoneNumber.length < 9) {
      formattedPhoneNumber = `${phoneCode} ${phoneNumber.replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3')}`
    }

    return formattedPhoneNumber
  }

  //detect status pembayaran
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
        if (
          QueryCashierPaymentStatus?.data?.data?.isClosed &&
          QueryAfterPayment?.data?.data?.canSeeDigitalReceipt === false
        ) {
          CoreUtilsCookies.setCookie('isSkipLifestyle', 'true')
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
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    baseUrl,
    cartId,
    router,
    QueryAfterPayment?.data?.data?.canSeeDigitalReceipt,
    QueryCashierPaymentStatus?.data?.data
  ])

  useEffect(() => {
    if (outletId && transId) {
      MutationHangingData.mutate(
        {
          outletId,
          transId,
          transactionTypeValues: 'dineIn',
          statutesSubmitted: 'SUBMITTED',
          mustCalculate: true,
          lifestyle: true
        },
        {
          onSuccess(response: any) {
            const cartID = head(filter(response?.data, x => x.status === 'SUBMITTED'))
            if (cartID) {
              const _cartID = head(filter(cartID?.carts, x => x.status === 'SUBMITTED'))
              if (size(_cartID?.cartId) > 2) {
                setCartId(_cartID?.cartId)
                localStorage.setItem('fooma_cart_id', _cartID?.cartId)
              }
            }
          }
        }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outletId, transId])

  // Query and Mutation
  const {
    data: SnapshotMenuDineIn,
    isSuccess,
    isFetching
  } = CoreHookMenu.useListDineInMenu({
    outletCode: branchCode,
    companyCode: companyCode,
    dataTransId: transId,
    isFetch: true
  })

  useEffect(() => {
    if (isSuccess && !isFetching && !isSyncOrder) {
      MutationSyncOrder.mutate(
        {
          brandId: SnapshotMenuDineIn?.data?.brandId,
          companyCode,
          outletCode: branchCode,
          outletId,
          platform: getBrowser(),
          transId
        },
        {
          onSuccess(response: any) {
            setSyncOrder(true)
            setCartId(response?.data?.cartId)
          }
        }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [branchCode, companyCode, outletId, transId, isSyncOrder, isSuccess])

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
    if (companyCode && transId && isSyncOrder) {
      SnapshotStatusTransId.mutate(
        {
          companyCode,
          transId
        },
        {
          onSuccess(response: any) {
            if (response?.data?.isClosed && QueryAfterPayment?.data?.data?.canSeeDigitalReceipt === false) {
              CoreUtilsCookies.setCookie('isSkipLifestyle', 'true')
              router.push(
                {
                  pathname: baseUrl + navigation.CLOSE_ORDER
                },
                undefined,
                { shallow: true }
              )
            } else if (response?.data?.isPaid && QueryAfterPayment?.data?.data?.canSeeDigitalReceipt) {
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
  }, [companyCode, transId, isSyncOrder, QueryAfterPayment?.data?.data?.canSeeDigitalReceipt])

  useEffect(() => {
    if (size(dataDetailCart?.cart?.phoneNumber) > 5) {
      const cleanedPhoneNumber = dataDetailCart?.cart?.phoneNumber?.startsWith('+')
        ? dataDetailCart?.cart?.phoneNumber
        : `+${dataDetailCart?.cart?.phoneNumber}`
      setPhoneCode(cleanedPhoneNumber?.slice(0, 3))
      setPhoneNumber(cleanedPhoneNumber?.slice(3))
    }
  }, [dataDetailCart])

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
    if (phoneNumber || dataDetailCart?.cart?.phoneNumber) {
      const cleanedPhoneNumber = phoneNumber.startsWith('0') ? phoneNumber.slice(1) : phoneNumber
      if (retryCount < retryLimit) {
        MutationAppleMember.mutate(
          {
            transId: transId,
            phoneNumber: phoneCode + cleanedPhoneNumber,
            companyCode: companyCode,
            outletCode: branchCode
          },
          {
            onSuccess: () => {
              setSyncSilentRegist(false)
            },
            onError: () => {
              setTimeout(() => {
                setRetryCount(retryCount + 1)
              }, retryDelay)
            }
          }
        )
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [branchCode, companyCode, transId, isSyncSilentRegist, retryCount])

  useEffect(() => {
    if (isSyncSilentRegist) {
      attemptMutation()
    }
  }, [isSyncSilentRegist, attemptMutation])

  const closePaymentModal = () => setShowPaymentModal(false)

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const onChangePhoneNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    const regex = /^[0-9\b]+$/
    const inputValue = e.target.value
    const cleanedPhoneNumber = inputValue.startsWith('0') ? inputValue.slice(1) : inputValue
    if (inputValue === '' || regex.test(inputValue)) {
      setPhoneNumber(cleanedPhoneNumber)
      localStorage.setItem('fooma_resto_phone_number', phoneCode + cleanedPhoneNumber)
      setSyncSilentRegist(false)
    }
  }

  const renderMain = useMemo(() => {
    return (
      <>
        <COMPONENT.PopUpFirstPageLifestyle
          isOpen={!isSkipLifestyle && !isSkip}
          transId={transId}
          companyCode={companyCode}
          branchCode={branchCode}
          actionClose={() => {
            setIsSkip(true)
            CoreUtilsCookies.setCookie('isSkipLifestyle', 'true')
          }}
        />
        <CustomModal.NotCompletedPayment
          open={isNotPayment}
          onClose={() => {
            setIsNotPayment(false)
            setCheckPayment(false)
          }}
        />
        <CustomModal.ShowPayment
          openCountryCodes={() => setIsCountryCodesVisible(true)}
          open={showPaymentModal}
          onClose={closePaymentModal}
          selectedPayment={''}
          onChangePhoneNumber={onChangePhoneNumber}
          disabledPay={MutationOrderPayment.isLoading || !phoneNumber}
          pay={() => {
            setShowPaymentModal(false)
            setSyncSilentRegist(true)
          }}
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

        <COMPONENT.BaseContainer className='pt-5 pb-32'>
          {QueryCashierPaymentStatus.isFetching && isCheckPayment ? <COMPONENT.LoadingLifestyle /> : null}

          {/* <COMPONENT.Promo203040 classNames='my-4' /> */}

          <div className='px-5 mt-2'>
            <COMPONENT.CardContainer>
              <div>
                <div className='flex flex-col items-center justify-center px-5 py-4 space-y-1'>
                  <div className='items-center justify-center py-5 text-center'>
                    <COMPONENT.TextM variant='white/100' type='regular'>
                      How was your dining experience?
                    </COMPONENT.TextM>
                    <COMPONENT.TextM variant='white/100' type='regular'>
                      Help us improve by sharing your thoughts!
                    </COMPONENT.TextM>
                  </div>
                  <div
                    className='flex flex-none justify-center items-center w-[168px] mt-1 gap-1 border border-white-100 rounded-3xl px-3 py-1'
                    onClick={() => {
                      window.open(`${url_survey}${companyCode}/${branchCode}/${transId}/order`, '_blank')
                    }}
                  >
                    <Image src={SVG.GoSurvey} alt='' width={20} height={20} />
                    <button>
                      <COMPONENT.TextM variant='white/100' type='medium' className=''>
                        Let&apos;s Take Survey
                      </COMPONENT.TextM>
                    </button>
                  </div>
                </div>
              </div>
            </COMPONENT.CardContainer>
          </div>

          {/* Card OUTLET */}
          <div className='px-5 mt-4'>
            <COMPONENT.CardContainer>
              <div className='flex items-center justify-between p-5 border-white-12'>
                <div className='flex items-center w-4/5 gap-4'>
                  <div className='relative grid flex-none w-12 rounded-full aspect-square bg-white-12 place-items-center'>
                    {dataDetailCart?.cart?.brandLogo && (
                      <Image alt='brand-logo' src={dataDetailCart?.cart?.brandLogo} layout='fill' />
                    )}
                  </div>
                  <div>
                    <COMPONENT.TextLL variant='white/100' type='bold'>
                      {dataDetailCart?.cart?.brandName}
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
            </COMPONENT.CardContainer>
          </div>

          {/* Card Payment */}
          <div className='px-5 mt-4'>
            <COMPONENT.CardContainer
              onClick={() => setShowPaymentModal(true)}
              className={clsx(phoneNumber.length < 6 && 'bg-[#F9A307]/10 border border-dandelion-400')}
            >
              <div className='flex items-center justify-between p-5'>
                <div className='flex items-center space-x-4'>
                  <div className='relative grid flex-none w-12 place-items-center'>
                    <Image src={SVG.FoomaWhite} alt='' width={48} height={48} />
                  </div>
                  <div>
                    {phoneNumber.length < 6 ? (
                      <>
                        <COMPONENT.TextL variant='white/80' type='medium'>
                          Fooma member
                        </COMPONENT.TextL>
                        <COMPONENT.TextM variant='white/50' type='regular'>
                          Tap to input phone number...
                        </COMPONENT.TextM>
                      </>
                    ) : (
                      <>
                        <COMPONENT.TextL variant='white/80' type='medium'>
                          Fooma member
                        </COMPONENT.TextL>
                        <COMPONENT.TextM variant='white/50' type='regular'>
                          {formatPhoneNumber(
                            phoneCode,
                            phoneNumber.startsWith('0') ? phoneNumber.slice(1) : phoneNumber
                          )}
                        </COMPONENT.TextM>
                      </>
                    )}
                  </div>
                </div>
                <Image src={SVG.WriteIcon} alt='' width={24} height={24} />
              </div>
            </COMPONENT.CardContainer>
          </div>

          {/* Card order */}

          <div className='px-5 mt-5'>
            <COMPONENT.CardContainer>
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
                      Potential coins
                    </COMPONENT.TextS>
                    <COMPONENT.TextS variant='dandelion/400' type='medium'>
                      {SnapshotMenuDineIn?.data?.visitPurpose !== 'dineIn'
                        ? 0
                        : `+${CoreUtilsNumbro.default.formatCurrency(potencyCoin?.toString() || '0')}`}
                    </COMPONENT.TextS>
                  </div>
                </div>
              </div>
            </COMPONENT.CardContainer>
          </div>

          {/* Card Summary */}

          <div className='px-5 mt-4'>
            <COMPONENT.CardBillSummary
              orderList={dataDetailCart?.cartItems}
              expand={expandOrderList}
              setExpand={setExpandOrderList}
            />
          </div>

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
                  <div className='flex justify-between'>
                    <COMPONENT.TextS variant='radical-red/600' type='regular'>
                      Discount & Promo
                    </COMPONENT.TextS>
                    <COMPONENT.TextS variant='radical-red/600' type='regular'>
                      {`- Rp ${CoreUtilsNumbro.default.formatCurrency(dataPriceTotal?.promo?.toString() || '0')}`}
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
                onClick={() => {
                  setCheckPayment(true)
                  QueryCashierPaymentStatus.refetch()
                  localStorage.setItem(
                    'fooma_phone_number',
                    phoneCode + phoneNumber.startsWith('0') ? phoneNumber.slice(1) : phoneNumber
                  )
                  setSyncSilentRegist(true)
                  if (!QueryCashierPaymentStatus?.data?.data?.isPaid) {
                    setIsNotPayment(true)
                  }
                  if (QueryCashierPaymentStatus?.data?.data?.isPaid) {
                    router.push(
                      {
                        pathname: baseUrl + navigation.PAYMENT_SUCCESS,
                        query: { cartId: cartId }
                      },
                      undefined,
                      { shallow: true }
                    )
                  }
                }}
                size='base'
                variant='primary'
                label='I have completed payment'
              />
            </div>
          </div>
        </COMPONENT.BaseContainer>
      </>
    )
  }, [
    isSkipLifestyle,
    isSkip,
    transId,
    companyCode,
    branchCode,
    isNotPayment,
    showPaymentModal,
    onChangePhoneNumber,
    MutationOrderPayment.isLoading,
    phoneNumber,
    phoneCode,
    isCountryCodesVisible,
    dataCountryCodes,
    QueryCashierPaymentStatus,
    isCheckPayment,
    dataDetailCart?.cart?.brandLogo,
    dataDetailCart?.cart?.brandName,
    dataDetailCart?.cart?.outletName,
    dataDetailCart?.cart?.order?.tableName,
    dataDetailCart?.cart?.order?.salesNum,
    dataDetailCart?.cart?.order?.paxTotal,
    dataDetailCart?.cart?.order?.updatedAt,
    dataDetailCart?.cartItems,
    SnapshotMenuDineIn?.data?.visitPurpose,
    potencyCoin,
    expandOrderList,
    dataPriceTotal?.subtotal,
    dataPriceTotal?.serviceOtherFees,
    dataPriceTotal?.tax,
    dataPriceTotal?.promo,
    dataPriceTotal?.totalOrder,
    router,
    baseUrl,
    cartId
  ])
  return renderMain
}

export default ViewOrder
