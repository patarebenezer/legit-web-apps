import Image from 'next/image'
import { useRouter } from 'next/router'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { CoreHookMenu } from '@fooma/menu'
import { CoreUtilsNumbro } from '@fooma/utils'
import { getBrowser } from '@utils/commons'
import { Modal, TextareaAutosize } from '@mui/material'
import { navigation } from '@utils/constants'
import { logEvent } from '@utils/gtag'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'

const Page: React.FC<TYPE.IProps> = ({
  baseUrl,
  companyCode,
  outletId,
  productId,
  transId,
  visitPurpose,
  visitPurposeId
}) => {
  const router = useRouter()

  // Local States
  const [dataMenuCustomize, setDataMenuCustomize] = useState<any>({})

  const [note, setNote] = useState<string>('')
  const [notesText, setNoteText] = useState<string>('')
  const [qty, setQty] = useState<number>(1)
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false)
  const [isValidated, setIsValidated] = useState<boolean>(false)
  const [selectedVariant, setSelectedVariant] = useState<TYPE.IItemVariant[]>([])
  const [notes, setNotes] = useState<boolean>(false)
  const [term, setTerm] = useState<boolean>(false)

  // Query and Mutation
  const SnapshotMenuCustomize = CoreHookMenu.useListDineInCustomizeOrder()
  const SnapshotStatusTransId = CoreHookMenu.useGetStatusTransId()
  const MutateAddToCartDineIn = CoreHookMenu.useAddToCartDineIn()

  // Params
  const paramsProduct: () => TYPE.IParamsProduct = useCallback(() => {
    return {
      brandId: dataMenuCustomize?.brand?.brandId || -99,
      note,
      outletId: outletId,
      platform: getBrowser(),
      productId: typeof productId === 'string' ? productId : '',
      productQty: qty,
      transactionTypeValue: 'dineIn',
      transId,
      variants:
        selectedVariant?.map(_variant => ({ variantId: _variant?.variantId, variantQty: _variant?.variantQty })) || [],
      visitPurpose: typeof visitPurpose === 'string' ? visitPurpose : '-99',
      visitPurposeId: typeof visitPurposeId === 'string' ? visitPurposeId : '-99'
    }
  }, [
    dataMenuCustomize?.brand?.brandId,
    note,
    outletId,
    productId,
    qty,
    selectedVariant,
    transId,
    visitPurpose,
    visitPurposeId
  ])

  // Handler
  const onSelectVariantRadio = useCallback(
    (params: TYPE.IActionSelectVariantRadio) => {
      const variantIds = params?.variants?.map((_el: TYPE.IItemVariant) => _el?.variantId)
      const isSelected = selectedVariant?.find(_el => _el?.variantId === params?.variant?.variantId)

      if (isSelected) {
        setSelectedVariant(_prev => _prev?.filter(_el => _el?.variantId !== params?.variant?.variantId))
      } else {
        setSelectedVariant(_prev => [
          ..._prev?.filter(_el => !variantIds?.includes(_el?.variantId)),
          { ...params?.variant, variantQty: 1 }
        ])
      }
    },
    [selectedVariant]
  )

  const onSelectVariantCheckBox = useCallback(
    (params: TYPE.IActionSelectVariantCheckBox) => {
      const variantIds = params?.variants?.map((_el: TYPE.IItemVariant) => _el?.variantId)
      const isSelected = selectedVariant?.find(_el => _el?.variantId === params?.variant?.variantId)

      if (isSelected) {
        setSelectedVariant(_prev => _prev?.filter(_el => _el?.variantId !== params?.variant?.variantId))
      } else {
        setSelectedVariant(_prev => [
          ..._prev?.filter(_el => !variantIds?.includes(_el?.variantId)),
          { ...params?.variant, variantQty: 1 }
        ])
      }
    },
    [selectedVariant]
  )

  const onSelectVariantCounter = useCallback(
    (params: TYPE.IActionSelectVariantCounter) => {
      const variantIds = params?.variants?.map((_el: TYPE.IItemVariant) => _el?.variantId)
      const isSelected = selectedVariant?.find(_el => _el?.variantId === params?.variant?.variantId)
      const isFullSelect: boolean =
        selectedVariant
          ?.filter(_el => variantIds?.find(_el2 => _el?.variantId === _el2))
          ?.reduce((_total: number, _variant: any) => _total + _variant?.variantQty, 0) === params?.maxQty

      if (
        (isSelected && isSelected?.variantQty > params?.variantQty && params?.variantQty !== 0) ||
        (!isFullSelect && isSelected && isSelected?.variantQty < params?.variantQty)
      ) {
        setSelectedVariant(_prev => [
          ..._prev?.map(_el =>
            _el?.variantId === params?.variant?.variantId
              ? {
                  ..._el,
                  variantQty: params?.variantQty
                }
              : _el
          )
        ])
      } else if (
        (isFullSelect && isSelected && params?.variantQty === 0) ||
        (!isFullSelect && isSelected && params?.variantQty === 0)
      ) {
        setSelectedVariant(_prev => [..._prev?.filter(_el => _el?.variantId !== params?.variant?.variantId)])
      } else if (!isFullSelect) {
        setSelectedVariant(_prev => [..._prev, { ...params?.variant, variantQty: 1 }])
      }
    },
    [selectedVariant]
  )

  const onAddToCart = useCallback(() => {
    if (!isSubmitted && isValidated) {
      logEvent('add_to_cart', {
        items: [{ item_id: dataMenuCustomize?.product?.id, item_name: dataMenuCustomize?.product?.name }]
      })

      setIsSubmitted(true)
      MutateAddToCartDineIn?.mutate(
        { ...paramsProduct() },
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
  }, [
    MutateAddToCartDineIn,
    baseUrl,
    dataMenuCustomize?.product?.id,
    dataMenuCustomize?.product?.name,
    isSubmitted,
    isValidated,
    paramsProduct,
    router
  ])

  // Snapshot
  useEffect(() => {
    if (
      outletId &&
      typeof productId === 'string' &&
      typeof visitPurpose === 'string' &&
      typeof visitPurposeId === 'string'
    )
      SnapshotMenuCustomize.mutate(
        {
          outletId,
          productId,
          visitPurpose,
          visitPurposeId
        },
        {
          onSuccess(response: any) {
            setDataMenuCustomize(response.data || {})
          }
        }
      )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outletId, productId, visitPurpose, visitPurposeId])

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
            if (error?.response?.data?.message === 'NO_LONGER_OR_INVALID_TRANS_ID') {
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
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    })
  }, [])

  useEffect(() => {
    if (qty === 0) {
      router.push(
        {
          pathname: baseUrl + navigation.ORDER
        },
        undefined,
        { shallow: true }
      )
    }
  }, [baseUrl, qty, router])

  useEffect(() => {
    if (!SnapshotMenuCustomize?.isSuccess) {
      return setIsValidated(false)
    } else {
      logEvent('view_item', {
        items: [{ item_id: dataMenuCustomize?.product?.id, item_name: dataMenuCustomize?.product?.name }]
      })
    }

    let isValid = true

    dataMenuCustomize?.variantCategories?.forEach((_e: TYPE.ICategory) => {
      let count = 0

      selectedVariant?.forEach((_x: TYPE.IItemVariant) => {
        _e?.variants?.forEach((_y: TYPE.IItemVariant) => {
          if (_x?.variantId === _y?.variantId) {
            count += _x?.variantQty
          }
        })
      })

      if (_e?.minQty > count) isValid = false
    })

    setIsValidated(isValid)
  }, [
    SnapshotMenuCustomize?.isSuccess,
    dataMenuCustomize?.product?.id,
    dataMenuCustomize?.product?.name,
    dataMenuCustomize?.variantCategories,
    selectedVariant
  ])

  // Banner Content
  const renderDescription = useMemo(() => {
    if (!dataMenuCustomize?.product) return null

    return (
      <div className='grid grid-cols-1 gap-2 p-5 bg-white-5 mb-3'>
        <div>
          {dataMenuCustomize?.product?.isBestSeller && <Image src={SVG.BestSeller} alt='' width={94} height={20} />}
          <COMPONENT.TextLLL variant='white/100' type='bold'>
            {dataMenuCustomize?.product?.name}
          </COMPONENT.TextLLL>
          {dataMenuCustomize?.basePrice &&
            dataMenuCustomize?.price &&
            dataMenuCustomize?.basePrice > dataMenuCustomize?.price && (
              <COMPONENT.TextS variant='white/50' type='regular' strikethrough>
                {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataMenuCustomize?.basePrice?.toString() || '0')}`}
              </COMPONENT.TextS>
            )}
          <COMPONENT.TextLL variant='white/100' type='medium'>
            {`Rp ${CoreUtilsNumbro.default.formatCurrency(dataMenuCustomize?.price?.toString() || '0')}`}
          </COMPONENT.TextLL>
        </div>
        <div className='flex gap-1 flex-wrap'>
          {dataMenuCustomize?.cashback && <COMPONENT.RibbonCashback />}
          {dataMenuCustomize?.hasDineInVoucher && <COMPONENT.RibbonPromo />}
          {dataMenuCustomize?.basePrice &&
            dataMenuCustomize?.price &&
            dataMenuCustomize?.basePrice > dataMenuCustomize?.price && (
              <COMPONENT.RibbonDiscount
                label={Math.ceil(
                  ((dataMenuCustomize?.basePrice - dataMenuCustomize?.price) / dataMenuCustomize?.basePrice) * 100
                )}
              />
            )}
        </div>
        <div
          role='button'
          onClick={() => {
            setTerm(true)
          }}
          className='flex items-center'
        >
          <COMPONENT.TextM variant='white/50' type='regular'>
            Read term and condition
          </COMPONENT.TextM>
          <div className='flex mt-0.5'>
            <Image src={SVG.ChevronRight} alt='' width={20} height={20} />
          </div>
        </div>
        <div>
          <COMPONENT.TextL variant='white/80' type='regular'>
            {dataMenuCustomize?.product?.detail}
          </COMPONENT.TextL>
        </div>
      </div>
    )
  }, [
    dataMenuCustomize?.basePrice,
    dataMenuCustomize?.cashback,
    dataMenuCustomize?.hasDineInVoucher,
    dataMenuCustomize?.price,
    dataMenuCustomize?.product
  ])

  const renderVariantCategory = useCallback(
    (params: TYPE.ICategory) => {
      return (
        <div className='px-5 py-4 bg-white-5'>
          <div className='mb-2'>
            <div>
              <div className='flex items-center gap-2'>
                <COMPONENT.TextLL variant='white/80' type='bold'>
                  {params?.variantCatName}
                </COMPONENT.TextLL>
                {params?.minQty === 0 && (
                  <span>
                    <COMPONENT.TextL variant='white/50' type='regular'>
                      {'(Optional)'}
                    </COMPONENT.TextL>
                  </span>
                )}
              </div>
              {params?.minQty > 0 && (
                <COMPONENT.TextM variant='white/50' type='regular'>
                  Choose min. {params?.minQty} items
                </COMPONENT.TextM>
              )}
              {params?.maxQty > 0 && (
                <COMPONENT.TextM variant='white/50' type='regular'>
                  Choose max. {params?.maxQty} items
                </COMPONENT.TextM>
              )}
            </div>
          </div>
          <div className='grid grid-cols-1 divide-y'>
            {params?.variants?.map((_variant: TYPE.IItemVariant, _idx: number) => (
              <div key={_idx}>
                {params?.maxQty === 1 && params?.minQty === 0 && (
                  <COMPONENT.InputCheckBoxVariant
                    isSelected={!!selectedVariant?.find(_el => _el?.variantId === _variant?.variantId)}
                    label={_variant?.variantName}
                    price={_variant?.variantPrice}
                    stock={_variant?.has_stock}
                    actionSelectVariant={() => {
                      onSelectVariantCheckBox({ variants: params?.variants, variant: _variant })
                    }}
                  />
                )}
                {params?.maxQty === 1 && params?.minQty === 1 && (
                  <COMPONENT.InputRadioVariant
                    isSelected={!!selectedVariant?.find(_el => _el?.variantId === _variant?.variantId)}
                    label={_variant?.variantName}
                    price={_variant?.variantPrice}
                    stock={_variant?.has_stock}
                    actionSelectVariant={() => {
                      onSelectVariantRadio({ variant: _variant, variants: params?.variants })
                    }}
                  />
                )}
                {params?.maxQty > 1 && (
                  <COMPONENT.InputCounterVariant
                    label={_variant?.variantName}
                    price={_variant?.variantPrice}
                    stock={_variant?.has_stock}
                    variantQty={selectedVariant?.find(_el => _el?.variantId === _variant?.variantId)?.variantQty || 0}
                    actionSelectVariant={(_variantQty: number) => {
                      onSelectVariantCounter({
                        maxQty: params?.maxQty,
                        variant: _variant,
                        variants: params?.variants,
                        variantQty: _variantQty
                      })
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )
    },
    [onSelectVariantCheckBox, onSelectVariantCounter, onSelectVariantRadio, selectedVariant]
  )

  const renderVariant = useMemo(() => {
    if (!dataMenuCustomize?.variantCategories?.length) return null

    return (
      <div className='grid grid-cols-1 gap-3'>
        {dataMenuCustomize?.variantCategories?.map((_categories: TYPE.ICategory, _idx: number) => (
          <div key={_idx}>{renderVariantCategory(_categories)}</div>
        ))}
      </div>
    )
  }, [dataMenuCustomize?.variantCategories, renderVariantCategory])

  const renderNotes = useMemo(() => {
    return (
      <div className='grid grid-cols-1 gap-3'>
        <div className='px-5 py-4 bg-white-5'>
          <div className='mb-2'>
            <div>
              <div className='flex justify-between'>
                <div className='flex items-center gap-2'>
                  <COMPONENT.TextLL variant='white/80' type='bold'>
                    Notes
                  </COMPONENT.TextLL>
                  <span>
                    <COMPONENT.TextL variant='white/50' type='regular'>
                      (Optional)
                    </COMPONENT.TextL>
                  </span>
                </div>
                <div
                  className='flex mt-0.5'
                  onClick={() => {
                    setNotes(true)
                    setNoteText(note)
                  }}
                >
                  <Image src={SVG.Pencil} alt='' width={16} height={16} />
                </div>
              </div>
              <span
                onClick={() => {
                  setNotes(true)
                  setNoteText(note)
                }}
              >
                <COMPONENT.TextL variant='white/50' type='regular'>
                  {note === '' ? 'Customization: No tomatoes, add parmesan, well done, or anything you want.' : note}
                </COMPONENT.TextL>
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }, [note])

  const renderModalTermCondition = useMemo(() => {
    return (
      <Modal open={term}>
        <div className='w-screen h-screen'>
          <div className='flex'>
            <div
              role='button'
              onClick={() => {
                setTerm(false)
              }}
              className='fixed z-50 top-5 w-full flex justify-end px-5'
            >
              <div className='w-11 z-50 grid place-content-center aspect-square  rounded-full bg-white-20'>
                <Image src={SVG.Close} alt='' width={24} height={24} />
              </div>
            </div>
            <div className='relative w-full h-[249px] mix-blend-overlay'>
              <Image
                className='object-cover'
                layout='fill'
                src={SVG.TermCondition}
                alt=''
                onError={(e: any) => (e.target.style.display = 'none')}
              />
            </div>
          </div>
          <COMPONENT.CardContainer
            className='w-full h-full flex flex-col space-y-3'
            style={{ background: 'rgba(6, 13, 44, 1)' }}
          >
            {dataMenuCustomize?.hasDineInVoucher && (
              <div className='px-5 py-4 bg-white-5'>
                <div className='mb-2'>
                  <div>
                    <div className='flex gap-2'>
                      <div className='top-2'>
                        <Image src={SVG.Cashback} alt='' width={40} height={40} />
                      </div>
                      <div className='w-full flex-row space y-2'>
                        <COMPONENT.TextLL variant='white/80' type='regular'>
                          Cashback
                        </COMPONENT.TextLL>
                        <span>
                          <COMPONENT.TextM variant='white/50' type='regular'>
                            Get instant cashback in the form of FOOMA Coins as a reward for every transaction you have
                            made. T&C applied.
                          </COMPONENT.TextM>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {dataMenuCustomize?.cashback && (
              <div className='px-5 py-4 bg-white-5'>
                <div className='mb-2'>
                  <div>
                    <div className='flex gap-2'>
                      <div className='top-2'>
                        <Image src={SVG.Promo} alt='' width={40} height={40} />
                      </div>
                      <div className='w-full flex-row space y-2'>
                        <COMPONENT.TextLL variant='white/80' type='regular'>
                          Promo
                        </COMPONENT.TextLL>
                        <span>
                          <COMPONENT.TextM variant='white/50' type='regular'>
                            FOOMA gives many types of promotions on regular basis, especially for the members.
                          </COMPONENT.TextM>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {dataMenuCustomize?.basePrice &&
              dataMenuCustomize?.price &&
              dataMenuCustomize?.basePrice > dataMenuCustomize?.price && (
                <div className='px-5 py-4 bg-white-5'>
                  <div className='mb-2'>
                    <div>
                      <div className='flex gap-2'>
                        <div className='top-2'>
                          <Image src={SVG.Discount} alt='' width={40} height={40} />
                        </div>
                        <div className='w-full flex-row space y-2'>
                          <COMPONENT.TextLL variant='white/80' type='regular'>
                            Discount Price
                          </COMPONENT.TextLL>
                          <span>
                            <COMPONENT.TextM variant='white/50' type='regular'>
                              With FOOMA, you can explore a lot of in-app discounts every day.
                            </COMPONENT.TextM>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
          </COMPONENT.CardContainer>
        </div>
      </Modal>
    )
  }, [
    dataMenuCustomize?.cashback,
    dataMenuCustomize?.hasDineInVoucher,
    dataMenuCustomize?.basePrice,
    dataMenuCustomize?.price,
    term
  ])

  const renderModalNotes = useMemo(() => {
    return (
      <Modal open={notes}>
        <div className='h-full w-full flex justify-center'>
          <COMPONENT.CardContainer
            className='w-full max-w-md flex flex-col rounded-none items-center text-center'
            style={{ background: 'rgba(6, 13, 44, 1)' }}
          >
            <div className='p-5 relative w-full'>
              <COMPONENT.TextLL variant='white/80' type='bold'>
                Notes
              </COMPONENT.TextLL>
              <div
                role='button'
                onClick={() => {
                  setNotes(false)
                }}
                className='absolute top-3 right-0 z-50 w-full flex justify-end'
              >
                <div className='w-11 z-50 grid place-content-center aspect-square rounded-full bg-white-20 mr-5'>
                  <Image src={SVG.Close} alt='' width={24} height={24} />
                </div>
              </div>
            </div>
            <form
              className='w-full'
              onSubmit={() => {
                setNote(notesText)
                setNotes(false)
              }}
            >
              <div className='px-5'>
                <TextareaAutosize
                  placeholder='e.g. Please leave food at the door/gate.'
                  onChange={e => setNoteText(e.target.value?.slice(0, 320))}
                  value={notesText}
                  className='w-full min-h-[400px] bg-transparent text-white-80 focus:outline-none'
                />
              </div>
              <div className='absolute px-5 bottom-0 z-50 w-full max-w-md divide-y divide-dashed'>
                <div className='w-full flex justify-between items-center py-3 border-b border-white-12'>
                  <COMPONENT.TextLL variant='white/80' type='bold'>
                    {notesText?.length} / 320
                  </COMPONENT.TextLL>
                  <button type='submit'>
                    <COMPONENT.Button variant='primary' size='sm' label='Save' disabled={notesText === ''} />
                  </button>
                </div>
              </div>
            </form>
          </COMPONENT.CardContainer>
        </div>
      </Modal>
    )
  }, [notes, notesText])

  const renderMain = useMemo(() => {
    return (
      <>
        <COMPONENT.BaseContainer className='pb-36'>
          <COMPONENT.BannerDetail
            productImg={
              dataMenuCustomize?.product?.customImage
                ? dataMenuCustomize?.product?.customImage
                : dataMenuCustomize?.product?.imgUrl || ''
            }
          />

          {renderDescription}

          {renderVariant}

          {renderNotes}

          {renderModalTermCondition}

          {renderModalNotes}

          <COMPONENT.FloatingAddMenu
            qty={qty}
            basePrice={dataMenuCustomize?.basePrice * qty || 0}
            price={dataMenuCustomize?.price * qty || 0}
            isValidated={isValidated}
            actionDecrease={() => {
              setQty(_prev => _prev - 1)
            }}
            actionIncrease={() => {
              setQty(_prev => _prev + 1)
            }}
            actionAddToCart={() => {
              onAddToCart()
            }}
            loading={MutateAddToCartDineIn.isLoading}
          />
        </COMPONENT.BaseContainer>
      </>
    )
  }, [
    MutateAddToCartDineIn.isLoading,
    dataMenuCustomize?.product?.imgUrl,
    dataMenuCustomize?.basePrice,
    dataMenuCustomize?.price,
    isValidated,
    onAddToCart,
    qty,
    renderDescription,
    renderModalNotes,
    renderModalTermCondition,
    renderNotes,
    renderVariant
  ])

  return renderMain
}

export default Page
