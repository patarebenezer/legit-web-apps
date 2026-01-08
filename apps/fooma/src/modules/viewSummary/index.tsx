import Image from 'next/image'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { CoreHookMenu } from '@fooma/menu'
import { navigation } from '@utils/constants'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'

const Page: React.FC<TYPE.IProps> = ({ baseUrl, branchCode, cartId, companyCode, transId }) => {
  const router = useRouter()

  // Local State
  const [dataDetailCart, setDataDetailCart] = useState<any>({})
  const [dataPriceTotal, setDataPriceTotal] = useState<any>({})
  const [dataMenuRecommendation, setDataMenuRecommendation] = useState<any>({})

  // Query and Mutation
  const SnapshotDetailCart = CoreHookMenu.useGetDetailCart()
  const SnapshotPriceTotal = CoreHookMenu.useCalculatePriceTotal()
  const SnapshotRecommendation = CoreHookMenu.useGetRecommendation()
  const SnapshotStatusTransId = CoreHookMenu.useGetStatusTransId()

  const MutateUpdateCartQty = CoreHookMenu.useUpdateCartQty()
  const MutateDeleteItemCart = CoreHookMenu.useDeleteItemCart()

  // Function
  const onChangeQty = useCallback(
    (params: { id: string; qty: number }) => {
      if (params?.qty > 0) {
        MutateUpdateCartQty?.mutate(
          {
            cartItemId: params?.id,
            qty: params?.qty
          },
          {
            onSuccess() {
              if (typeof cartId === 'string') {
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
            }
          }
        )
      } else {
        MutateDeleteItemCart?.mutate(
          {
            cartItemId: params?.id
          },
          {
            onSuccess() {
              router.push(
                {
                  pathname: baseUrl + navigation.ORDER
                },
                undefined,
                { shallow: true }
              )
            }
          }
        )
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [baseUrl, router]
  )

  const onActionToAddMenu = useCallback(
    (params: TYPE.IActionToAddMenu) => {
      router.push(
        {
          pathname: baseUrl + navigation.ADD_MENU,
          query: {
            productId: params?.productId || '',
            visitPurpose: params?.visitPurpose || '',
            visitPurposeId: params?.visitPurposeId || ''
          }
        },
        undefined,
        { shallow: true }
      )
    },
    [baseUrl, router]
  )

  // Snapshot
  useEffect(() => {
    if (typeof cartId === 'string') {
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
    if (branchCode && dataDetailCart?.cart?.visitPurpose && dataDetailCart?.cart?.visitPurposeId) {
      SnapshotRecommendation.mutate(
        {
          outletCode: branchCode,
          visitPurpose: dataDetailCart?.cart?.visitPurpose,
          visitPurposeId: dataDetailCart?.cart?.visitPurposeId
        },
        {
          onSuccess(response: any) {
            setDataMenuRecommendation(response?.data || [])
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

  // Banner Content
  const renderListOrder = useMemo(() => {
    if (
      !dataDetailCart?.cartItems?.length ||
      !dataDetailCart?.cart?.visitPurpose ||
      !dataDetailCart?.cart?.visitPurposeId
    ) {
      return null
    }

    return (
      <div className='px-5 mt-4'>
        <div className='bg-white-5 rounded-2xl p-5'>
          <div className='mb-4'>
            <COMPONENT.TextL variant='white/100' type='bold'>
              Your Order {`(${dataDetailCart?.cartItems?.length})`}
            </COMPONENT.TextL>
          </div>
          <div className='grid grid-cols-1 divide-y divide-white-12'>
            {dataDetailCart?.cartItems?.map((_item: TYPE.IItemCart, _idx: number) => (
              <COMPONENT.CardOrderCart
                key={_idx}
                data={_item}
                actionDecrease={() => {
                  onChangeQty({ id: _item?.id, qty: _item?.qty - 1 })
                }}
                actionIncrease={() => {
                  onChangeQty({ id: _item?.id, qty: _item?.qty + 1 })
                }}
                actionUpdate={() => {
                  router.push(
                    {
                      pathname: baseUrl + navigation.UPDATE_MENU,
                      query: {
                        cartId: _item?.id,
                        productId: _item?.productId,
                        visitPurpose: dataDetailCart?.cart?.visitPurpose,
                        visitPurposeId: dataDetailCart?.cart?.visitPurposeId
                      }
                    },
                    undefined,
                    { shallow: true }
                  )
                }}
              />
            ))}
          </div>
        </div>
      </div>
    )
  }, [
    baseUrl,
    dataDetailCart?.cart?.visitPurpose,
    dataDetailCart?.cart?.visitPurposeId,
    dataDetailCart?.cartItems,
    onChangeQty,
    router
  ])

  const renderRecommendation = useMemo(() => {
    if (
      !dataMenuRecommendation?.data?.[0]?.data?.length ||
      !dataMenuRecommendation?.visitPurpose ||
      !dataMenuRecommendation?.visitPurposeId
    ) {
      return null
    }

    return (
      <div className='px-6 mt-10'>
        <div className='mb-4'>
          <COMPONENT.TextLL variant='white/80' type='bold'>
            {dataMenuRecommendation?.data?.[0]?.name}
          </COMPONENT.TextLL>
        </div>
        <div className='flex gap-4 overflow-x-auto'>
          {dataMenuRecommendation?.data?.[0]?.data?.map((_menu: TYPE.IItemCategory, _idx: number) => {
            if (!_menu?.isShowOnFooma && !_menu?.isShowOnPwa) {
              return null
            }
            return (
              <COMPONENT.CardRecommendation
                key={_idx}
                data={_menu}
                actionToAddMenu={() => {
                  onActionToAddMenu({
                    productId: _menu?.productId,
                    visitPurpose: dataMenuRecommendation?.visitPurpose,
                    visitPurposeId: dataMenuRecommendation?.visitPurposeId
                  })
                }}
              />
            )
          })}
        </div>
      </div>
    )
  }, [
    dataMenuRecommendation?.data,
    dataMenuRecommendation?.visitPurpose,
    dataMenuRecommendation?.visitPurposeId,
    onActionToAddMenu
  ])

  const renderAction = useMemo(() => {
    return (
      <div
        role='button'
        onClick={() => {
          router.push(
            {
              pathname: baseUrl + navigation.ORDER_CONFIRM,
              query: { cartId: cartId }
            },
            undefined,
            { shallow: true }
          )
        }}
        className='fixed bottom-0 z-50 w-full max-w-md p-5'
      >
        <COMPONENT.Button
          iscentered='true'
          variant='primary'
          size='base'
          label='Order Now'
          righticon={<Image src={SVG.ChevronRight} alt='' width={24} height={24} />}
        />
      </div>
    )
  }, [baseUrl, cartId, router])

  const renderMain = useMemo(() => {
    return (
      <COMPONENT.BaseContainer className='pb-24'>
        <COMPONENT.AlertDownload isScrolled={true} />

        <COMPONENT.HeaderViewSummary
          actionAddMore={() => {
            router.push(
              {
                pathname: baseUrl + navigation.ORDER
              },
              undefined,
              { shallow: true }
            )
          }}
        />

        {/* <COMPONENT.Promo203040 classNames='mt-5' /> */}

        <COMPONENT.CardSummaryCart data={dataDetailCart.cart} priceData={dataPriceTotal} />

        {renderListOrder}

        {renderRecommendation}

        <COMPONENT.CardPriceTotal data={dataPriceTotal} />

        {renderAction}
      </COMPONENT.BaseContainer>
    )
  }, [baseUrl, dataDetailCart.cart, dataPriceTotal, renderAction, renderListOrder, renderRecommendation, router])

  return renderMain
}

export default Page
