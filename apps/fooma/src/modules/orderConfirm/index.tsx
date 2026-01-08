import Image from 'next/image'
import { useRouter } from 'next/router'
import { useEffect, useMemo, useState } from 'react'
import Modal from '@mui/material/Modal'
import { CoreHookMenu } from '@fooma/menu'
import { CoreUtilsNumbro } from '@fooma/utils'
import { navigation } from '@utils/constants'
import * as COMPONENT from '@components/index'
import * as IMG from '@configs/Images'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'
import { logEvent } from '@utils/gtag'

const Page: React.FC<TYPE.IProps> = ({ baseUrl, cartId, transId }) => {
  const router = useRouter()

  // Local State
  const [dataDetailCart, setDataDetailCart] = useState<any>({})
  const [activeOutOfStock, setActiveOutOfStock] = useState<boolean>(false)
  const [activeTimeOut, setActiveTimeOut] = useState<boolean>(false)
  const [activeConfirmOrder, setActiveConfirmOrder] = useState<boolean>(false)
  const [activeOrderReceived, setActiveOrderReceived] = useState<boolean>(false)

  // Query and Mutation
  const SnapshotDetailCart = CoreHookMenu.useGetDetailCart()

  const MutatePlaceOrder = CoreHookMenu.useOrderMenu()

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
          },
          onError(error: any) {
            if (error?.response?.data?.message === 'DATA_NOT_EXIST') {
              router.push(
                {
                  pathname: baseUrl + navigation.ORDER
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
  }, [cartId])

  // Content Banner
  const renderListOrder = useMemo(() => {
    if (!dataDetailCart?.cartItems?.length) {
      return null
    }

    return (
      <>
        <div className='px-5 mt-3'>
          <COMPONENT.TextLL variant='white/100' type='bold'>
            Continue to order?
          </COMPONENT.TextLL>
          <COMPONENT.TextM variant='white/50' type='regular'>
            Please recheck your order whether it is correct
          </COMPONENT.TextM>
        </div>
        <div className='px-5 mt-4'>
          {dataDetailCart?.cartItems?.map((_cart: any, _idx: number) => (
            <div className='flex gap-1' key={_idx}>
              <div className='w-7 flex-none'>
                <COMPONENT.TextM variant='dandelion/500' type='bold'>
                  {_cart?.qty}x
                </COMPONENT.TextM>
              </div>
              <div className='w-full grid grid-cols-1 gap-1'>
                <div className='flex justify-between'>
                  <COMPONENT.TextM variant='white/100' type='medium'>
                    {_cart?.productName}
                  </COMPONENT.TextM>
                  <div className='w-[88px] text-right flex-none whitespace-nowrap'>
                    <COMPONENT.TextS variant='white/100' type='bold'>
                      {`Rp ${CoreUtilsNumbro.default.formatCurrency(_cart?.showPrice?.toString() || '0')}`}
                    </COMPONENT.TextS>
                  </div>
                </div>
                <div className='grid grid-cols-1 gap-1'>
                  {_cart?.choosenVariants?.map((_variant: any) => (
                    <div key={_variant?.variantId} className='flex justify-between'>
                      <div className='flex gap-1'>
                        <COMPONENT.TextS variant='dandelion/500' type='medium'>
                          {_variant?.variantQty}x
                        </COMPONENT.TextS>
                        <COMPONENT.TextS variant='white/50' type='regular'>
                          {_variant?.variantName}
                        </COMPONENT.TextS>
                      </div>
                      <div className='w-[88px] text-right flex-none whitespace-nowrap'>
                        <COMPONENT.TextS variant='white/50' type='regular'>
                          {_variant?.variantPrice > 0
                            ? `Rp ${CoreUtilsNumbro.default.formatCurrency(_variant?.variantPrice?.toString() || '0')}`
                            : 'free'}
                        </COMPONENT.TextS>
                      </div>
                    </div>
                  ))}
                </div>
                {_cart?.note && (
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    Notes: {_cart?.note}
                  </COMPONENT.TextS>
                )}
              </div>
            </div>
          ))}
        </div>
      </>
    )
  }, [dataDetailCart?.cartItems])

  const renderFloatingButton = useMemo(() => {
    if (!dataDetailCart?.cartItems?.length) {
      return null
    }

    return (
      <div className='fixed bottom-0 z-50 w-full max-w-md bg-gradient-to-t from-[#060D2C]/100 to-[#060D2C]/0 py-6'>
        <div className='w-full max-w-md px-5 mt-6'>
          <div
            className='w-full flex justify-between items-center rounded-2xl bg-white-12 border-2 border-white-20 px-3 py-2'
            style={{
              boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)'
            }}
          >
            <div className='grid grid-cols-1 gap-0.5'>
              <div>
                <COMPONENT.TextM variant='white/80' type='bold'>
                  {`Rp ${CoreUtilsNumbro.default.formatCurrency(
                    dataDetailCart?.cartItems
                      ?.reduce((_total: any, _cart: any) => _total + _cart?.showPrice, 0)
                      .toString() || '0'
                  )}`}
                </COMPONENT.TextM>
              </div>
              <div className='flex items-center'>
                <div>
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    {dataDetailCart?.cartItems?.length} {'Item(s) to order'}
                  </COMPONENT.TextS>
                </div>
                <div className='flex mt-0.5'>
                  <Image src={SVG.ChevronRight} alt='' width={16} height={16} />
                </div>
              </div>
            </div>

            <div
              role='button'
              onClick={() => {
                if (MutatePlaceOrder.isLoading) {
                  return
                }

                logEvent('place_order', {
                  transaction_id: transId,
                  items: dataDetailCart?.cartItems.map((item: any) => ({ item_id: item.id, item_name: item.name }))
                })
                setActiveConfirmOrder(true)

                MutatePlaceOrder.mutate(
                  {
                    cartId: typeof cartId === 'string' ? cartId : '-99'
                  },
                  {
                    onSuccess() {
                      setActiveConfirmOrder(false)
                      setActiveOrderReceived(true)
                      router.push(
                        {
                          pathname: baseUrl + navigation.ORDER_SUCCESS,
                          query: { cartId }
                        },
                        undefined,
                        { shallow: true }
                      )
                      setActiveOrderReceived(false)
                    },
                    onError(error: any) {
                      setActiveConfirmOrder(false)

                      switch (error?.response?.data?.message) {
                        case 'REQUEST_TIMEOUT':
                          setActiveTimeOut(true)
                          return
                        case 'OUT_OF_STOCK':
                          setActiveOutOfStock(true)
                          return
                        case 'ORDER_CLOSED':
                          router.push(
                            {
                              pathname: baseUrl + navigation.CLOSE_ORDER
                            },
                            undefined,
                            { shallow: true }
                          )
                          return
                        default:
                          return
                      }
                    }
                  }
                )
              }}
            >
              <COMPONENT.Button
                loading={MutatePlaceOrder.isLoading}
                disabled={MutatePlaceOrder.isLoading}
                variant='primary'
                label='Proceed'
                size='sm'
                righticon={<Image src={SVG.ChevronRight} alt='' width={24} height={24} />}
              />
            </div>
          </div>
        </div>
      </div>
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseUrl, cartId, dataDetailCart?.cartItems, router, transId])

  const renderOutOfStock = useMemo(() => {
    return (
      <Modal open={activeOutOfStock}>
        <div className='relative h-full flex justify-center bg-scaffold-100 overflow-hidden'>
          <div className='w-full max-w-md overflow-y-auto'>
            <div className='w-full h-[244px] relative mt-16 mb-8'>
              <Image className='object-contain' layout='fill' src={IMG.OutOfStock} alt='' />
            </div>
            <div className='text-center'>
              <COMPONENT.TextLLL className='mb-2' variant='white/100' type='bold'>
                Some items just out of stock
              </COMPONENT.TextLLL>
              <COMPONENT.TextL variant='white/100' type='regular'>
                You can rearrange items in cart detail, or you want to continue with in stock iterm only
              </COMPONENT.TextL>
            </div>
          </div>

          <div className='z-10 fixed bottom-0 w-full flex justify-center'>
            <button
              onClick={() => {
                router.push(
                  {
                    pathname: baseUrl + navigation.VIEW_ORDER,
                    query: { cartId }
                  },
                  undefined,
                  { shallow: true }
                )
                setActiveOutOfStock(false)
              }}
              className='w-full h-full max-w-md p-5'
            >
              <COMPONENT.Button iscentered='true' variant='outline' size='base' label='Back to cart detail' />
            </button>
          </div>
        </div>
      </Modal>
    )
  }, [activeOutOfStock, baseUrl, cartId, router])

  const renderTimeOut = useMemo(() => {
    return (
      <Modal open={activeTimeOut}>
        <div className='relative h-full flex justify-center bg-scaffold-100 overflow-hidden'>
          <div className='w-full max-w-md overflow-y-auto'>
            <div className='w-full h-[244px] relative mt-16 mb-8'>
              <Image className='object-contain' layout='fill' src={IMG.TimeOut} alt='' />
            </div>
            <div className='text-center'>
              <COMPONENT.TextLLL className='mb-2' variant='white/100' type='bold'>
                Oops! response time out
              </COMPONENT.TextLLL>
              <COMPONENT.TextL variant='white/100' type='regular'>
                Your connection or the server has been slowly response. You can hit try again button or you can call our
                outlet staff
              </COMPONENT.TextL>
            </div>
          </div>

          <div className='z-10 fixed bottom-0 w-full flex justify-center p-5'>
            <div className='w-full max-w-md'>
              <button
                onClick={() => {
                  if (MutatePlaceOrder.isLoading) {
                    return
                  }

                  setActiveTimeOut(false)

                  logEvent('place_order', {
                    transaction_id: transId,
                    items: dataDetailCart?.cartItems.map((item: any) => ({ item_id: item.id, item_name: item.name }))
                  })

                  setActiveConfirmOrder(true)

                  MutatePlaceOrder.mutate(
                    {
                      cartId: typeof cartId === 'string' ? cartId : '-99'
                    },
                    {
                      onSuccess() {
                        setActiveConfirmOrder(false)
                        setActiveOrderReceived(true)
                        router.push(
                          {
                            pathname: baseUrl + navigation.ORDER_SUCCESS,
                            query: { cartId }
                          },
                          undefined,
                          { shallow: true }
                        )
                        setActiveOrderReceived(false)
                      },
                      onError(error: any) {
                        setActiveConfirmOrder(false)

                        switch (error?.response?.data?.message) {
                          case 'REQUEST_TIMEOUT':
                            setActiveTimeOut(true)
                            return
                          case 'OUT_OF_STOCK':
                            setActiveOutOfStock(true)
                            return
                          case 'ORDER_CLOSED':
                            router.push(
                              {
                                pathname: baseUrl + navigation.CLOSE_ORDER
                              },
                              undefined,
                              { shallow: true }
                            )
                            return
                          default:
                            return
                        }
                      }
                    }
                  )
                }}
                className='w-full p-5'
              >
                <COMPONENT.Button iscentered='true' variant='primary' size='base' label='Try Again' />
              </button>

              <button
                onClick={() => {
                  router.push(
                    {
                      pathname: baseUrl + navigation.VIEW_SUMMARY,
                      query: { cartId }
                    },
                    undefined,
                    { shallow: true, scroll: true }
                  )
                  setActiveTimeOut(false)
                }}
                className='w-full'
              >
                <COMPONENT.Button iscentered='true' variant='ghost' size='base' label='Back to cart detail' />
              </button>
            </div>
          </div>
        </div>
      </Modal>
    )
  }, [MutatePlaceOrder, activeTimeOut, baseUrl, cartId, dataDetailCart?.cartItems, router, transId])

  const renderWaitingOrder = useMemo(() => {
    return (
      <Modal open={activeConfirmOrder}>
        <div className='h-full flex items-center justify-center p-5'>
          <COMPONENT.CardContainer
            className='p-5 w-full flex flex-col items-center text-center space-y-5'
            style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(32px)' }}
          >
            <Image alt='sending-ebill' src={SVG.Loading} />
            <COMPONENT.TextLL variant='white/80' type='bold'>
              Processing Your Order
            </COMPONENT.TextLL>
            <COMPONENT.TextM variant='white/50' type='regular'>
              Please do not close or refresh this page
            </COMPONENT.TextM>
          </COMPONENT.CardContainer>
        </div>
      </Modal>
    )
  }, [activeConfirmOrder])

  const renderOrderReceived = useMemo(() => {
    return (
      <Modal open={activeOrderReceived}>
        <div className='h-full flex items-center justify-center p-5'>
          <COMPONENT.CardContainer
            className='p-5 w-full flex flex-col items-center text-center space-y-5'
            style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(32px)' }}
          >
            <Image alt='sending-ebill' src={SVG.OrderReceived} />
            <COMPONENT.TextLL variant='white/80' type='bold'>
              Order Received
            </COMPONENT.TextLL>
            <COMPONENT.TextM variant='white/50' type='regular'>
              Sit tight. Good food is coming to you.
            </COMPONENT.TextM>
          </COMPONENT.CardContainer>
        </div>
      </Modal>
    )
  }, [activeOrderReceived])

  const renderMain = useMemo(() => {
    return (
      <COMPONENT.BaseContainer>
        <COMPONENT.HeaderOrderConfirm />

        {renderListOrder}

        {renderFloatingButton}

        {renderOutOfStock}

        {renderTimeOut}

        {renderWaitingOrder}

        {renderOrderReceived}
      </COMPONENT.BaseContainer>
    )
  }, [renderListOrder, renderFloatingButton, renderOutOfStock, renderTimeOut, renderWaitingOrder, renderOrderReceived])

  return renderMain
}

export default Page
