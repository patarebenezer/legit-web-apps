import { debounce } from 'lodash'
import { useRouter } from 'next/router'
import { useCallback, useEffect, useMemo, useState, useRef } from 'react'
import { CoreHookMenu } from '@fooma/menu'
import { CoreUtilsCookies } from '@fooma/utils'
import { navigation } from '@utils/constants'
import { getBrowser } from '@utils/commons'
import * as COMPONENT from '@components/index'
import * as TYPE from './type'

const Category: React.FC<TYPE.IPropsCategory> = ({ actionToAddMenu, data, setterRef }) => {
  const menuRef = useRef(null)

  useEffect(() => {
    setterRef((_prev: any) => ({ ..._prev, [data?.name?.replaceAll(' ', '_')]: menuRef }))
  }, [data?.name, setterRef])

  return (
    <div ref={menuRef} className='px-6 mt-10'>
      <div className='mb-4'>
        <COMPONENT.TextLL variant='white/80' type='bold'>
          {data?.name}
        </COMPONENT.TextLL>
      </div>
      <div className='grid grid-cols-1 gap-4'>
        {data?.data?.map((_menu: TYPE.IItemCategory, _idx: number) => {
          if (!_menu?.isShowOnFooma && !_menu?.isShowOnPwa) {
            return null
          }

          return (
            <COMPONENT.CardProduct
              key={_idx}
              data={_menu}
              actionToAddMenu={() => {
                actionToAddMenu({ productId: _menu?.productId })
              }}
            />
          )
        })}
      </div>
    </div>
  )
}

const Page: React.FC<TYPE.IProps> = ({ baseUrl, branchCode, companyCode, isSuccess, outletId, transId }) => {
  const router = useRouter()

  // Global State
  const isStaySplashScreen = CoreUtilsCookies.getCookie('isStaySplashScreen')
  const [isStay, setIsStay] = useState<boolean>(false)
  const isSkipPhoneNumber = CoreUtilsCookies.getCookie('isSkipPhoneNumber')
  const [isSkip, setIsSkip] = useState<boolean>(false)

  // Local State
  const [potencyCoin, setPotencyCoin] = useState<number>(0)
  const [activeCartId, setActiveCartId] = useState<string>('')
  const [isActiveMenu, setIsActiveMenu] = useState<boolean>(false)
  const [isMember, setIsMember] = useState<boolean>(true)
  const [isActiveFlaggingBill, setIsActiveFlaggingBill] = useState<boolean>(false)
  const [hangingData, setHangingData] = useState<TYPE.IPropsHangingCart[]>([])
  const [menuRefs, setMenuRefs] = useState<any>({})
  const [menuCurrentRefs, setMenuCurrentRefs] = useState<any>({})
  const [activeMenu, setActiveMenu] = useState<any>('')
  const [scrollWidth, setscrollWidth] = useState<number>(0)

  // Query and Mutation
  const SnapshotMenuDineIn = CoreHookMenu.useListDineInMenu({
    outletCode: branchCode,
    companyCode: companyCode,
    dataTransId: transId,
    isFetch: isSuccess
  })
  const SnapshotGetPotencyCoin = CoreHookMenu.useGetPotencyCoin()
  const SnapshotStatusTransId = CoreHookMenu.useGetStatusTransId()

  const MutationSyncOrder = CoreHookMenu.useSyncOrder()
  const MutationHangingData = CoreHookMenu.useHangingData()
  const MutationDeleteCart = CoreHookMenu.useDeleteCart()

  const response = useMemo(() => SnapshotMenuDineIn?.data?.data || [], [SnapshotMenuDineIn?.data?.data])
  const favoriteData = useMemo(() => {
    const randomFavorite = response?.favorite?.[Math.floor(Math.random() * response?.favorite?.length)]
    if (!randomFavorite?.isShowOnFooma && !randomFavorite?.isShowOnPwa) {
      return {}
    }
    if (!randomFavorite?.has_stock) {
      return {}
    }
    return randomFavorite
  }, [response?.favorite])

  // Functions
  const onClickCart = useCallback(() => {
    if (hangingData?.[0]?.carts?.[0]?.cartId) {
      router.push(
        {
          pathname: baseUrl + navigation.VIEW_SUMMARY,
          query: { cartId: hangingData?.[0]?.carts?.[0]?.cartId }
        },
        undefined,
        { shallow: true, scroll: true }
      )
    } else if (hangingData?.[1]?.carts?.[0]?.cartId) {
      router.push(
        {
          pathname: baseUrl + navigation.VIEW_ORDER,
          query: { cartId: hangingData?.[1]?.carts?.[0]?.cartId }
        },
        undefined,
        { shallow: true }
      )
    } else {
      router.push(
        {
          pathname: baseUrl + '/cart'
        },
        undefined,
        { shallow: true }
      )
    }
  }, [baseUrl, hangingData, router])

  const onClickSearch = useCallback(() => {
    router.push({ pathname: baseUrl + '/search' }, undefined, { shallow: true })
  }, [baseUrl, router])

  const onActionToAddMenu = useCallback(
    async (params: TYPE.IActionToAddMenu) => {
      router.push(
        {
          pathname: baseUrl + navigation.ADD_MENU,
          query: {
            productId: params?.productId || '',
            visitPurpose: response?.visitPurpose || '',
            visitPurposeId: response?.visitPurposeId || ''
          }
        },
        undefined,
        { shallow: true }
      )
    },
    [baseUrl, response?.visitPurpose, response?.visitPurposeId, router]
  )

  const onScroll = useCallback(
    (_val: number) => {
      if (menuCurrentRefs?.length) {
        const menuIndex = menuCurrentRefs?.findIndex((_menu: any) => _menu?.offsetTop - 138 > _val)
        const menuNextIndex = menuCurrentRefs?.findIndex((_menu: any) => _menu?.offsetTop - 138 < _val)

        if (menuCurrentRefs?.[menuIndex]?.name !== activeMenu) {
          if (menuNextIndex !== -1) {
            return setActiveMenu(
              menuCurrentRefs[menuIndex !== -1 ? menuIndex - 1 : menuCurrentRefs?.length - 1]?.name
                ?.split('_')
                ?.join(' ')
            )
          } else {
            return setActiveMenu('')
          }
        }
      }
    },
    [activeMenu, menuCurrentRefs]
  )

  const debouncedResults = useMemo(() => debounce(onScroll, 250), [onScroll])

  // Snapshot
  useEffect(() => {
    if (activeCartId && hangingData?.[1]?.carts?.[0]?.cartId) {
      SnapshotGetPotencyCoin.mutate(
        {
          cartId: activeCartId
        },
        {
          onSuccess(response: any) {
            setPotencyCoin(response?.data?.potensiCoin || 0)
          }
        }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCartId, hangingData])

  useEffect(() => {
    if (companyCode && transId) {
      SnapshotStatusTransId.mutate(
        {
          companyCode,
          transId
        },
        {
          onSuccess(response: any) {
            setIsMember(response?.data?.isAppliedMember)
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
    setscrollWidth(window.pageYOffset)
  }, [])

  useEffect(() => {
    const _scrollView = localStorage.getItem('scrollView')

    if (_scrollView && Object.keys(response)?.length) {
      window.scrollTo({
        top: +_scrollView,
        left: 0,
        behavior: 'smooth'
      })
      localStorage.removeItem('scrollView')
    }
  }, [response])

  useEffect(() => {
    const updateScrollDirection = () => {
      setscrollWidth(window.pageYOffset)
      debouncedResults(window.pageYOffset)
    }

    window.addEventListener('scroll', updateScrollDirection) // add event listener

    return () => {
      window.removeEventListener('scroll', updateScrollDirection) // clean up
    }
  }, [debouncedResults, scrollWidth])

  useEffect(() => {
    if (Object.entries(menuRefs)?.length) {
      setMenuCurrentRefs(
        Object.entries(menuRefs)?.map((_e: any) => ({
          name: _e?.[0],
          offsetTop: _e?.[1]?.current?.offsetTop
        }))
      )
    }
  }, [menuRefs])

  useEffect(() => {
    if (outletId && transId) {
      MutationHangingData.mutate(
        {
          outletId,
          transId,
          transactionTypeValues: 'dineIn',
          statutesSubmitted: 'SUBMITTED',
          statutesWaiting: 'WAITING',
          mustCalculate: true,
          lifestyle: false
        },
        {
          onSuccess(response: any) {
            setHangingData(response?.data)
          }
        }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outletId, transId])

  useEffect(() => {
    if (response?.brandId && (hangingData?.[0]?.carts?.[0]?.cartId || hangingData?.[1]?.carts?.[0]?.cartId)) {
      MutationSyncOrder.mutate({
        brandId: response?.brandId,
        companyCode,
        outletCode: branchCode,
        outletId,
        platform: getBrowser(),
        transId
      })
    }

    if (hangingData?.[0]?.carts?.[0]?.cartId) {
      setActiveCartId(hangingData?.[0]?.carts?.[0]?.cartId)
    } else if (hangingData?.[1]?.carts?.[0]?.cartId) {
      setActiveCartId(hangingData?.[1]?.carts?.[0]?.cartId)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [branchCode, companyCode, response?.brandId, hangingData, outletId, transId])

  // Content Banner
  const renderPromo = useMemo(() => {
    const _allDataCategory: TYPE.IItemCategory[] = []

    response?.dataCategory?.forEach(
      (_category: TYPE.IDataCategory) =>
        _category?.data?.forEach((_menu: TYPE.IItemCategory) => _allDataCategory.push(_menu))
    )

    const responsePromo =
      _allDataCategory?.filter((_menu: TYPE.IItemCategory) => {
        return _menu?.basePrice > _menu?.price
      }) || []

    if (!responsePromo.length) return null

    return (
      <div className='px-6 mt-10'>
        <div className='mb-4'>
          <COMPONENT.TextLL variant='white/80' type='bold'>
            Today’s Promo
          </COMPONENT.TextLL>
        </div>
        <div className='flex gap-4 overflow-x-auto'>
          {responsePromo?.map((_menu: TYPE.IItemCategory, _idx: number) => {
            if (!_menu?.isShowOnFooma && !_menu?.isShowOnPwa) {
              return null
            }
            return (
              <COMPONENT.CardPromo
                key={_idx}
                data={_menu}
                actionToAddMenu={() => {
                  onActionToAddMenu({ productId: _menu?.productId })
                }}
              />
            )
          })}
        </div>
      </div>
    )
  }, [onActionToAddMenu, response?.dataCategory])

  const renderRecomendation = useMemo(() => {
    if (!response?.todayPromo?.length) return null

    return (
      <>
        <div className='px-6 mt-10'>
          <div className='mb-4'>
            <COMPONENT.TextLL variant='white/80' type='bold'>
              Recommendations
            </COMPONENT.TextLL>
          </div>

          <div className='flex gap-4 overflow-x-auto'>
            {response?.todayPromo?.map((_recommendation: any, _idx: number) => {
              if (!_recommendation?.isShowOnFooma && !_recommendation?.isShowOnPwa) {
                return null
              }
              return (
                <COMPONENT.CardRecommendation
                  key={_idx}
                  data={_recommendation}
                  actionToAddMenu={() => {
                    onActionToAddMenu({ productId: _recommendation?.productId })
                  }}
                />
              )
            })}
          </div>
        </div>
      </>
    )
  }, [response?.todayPromo, onActionToAddMenu])

  const renderCategory = useMemo(() => {
    if (!response?.dataCategory?.length) return null

    return (
      <>
        {response?.dataCategory?.map((_item: TYPE.IDataCategory, _idx: number) => (
          <Category
            key={_idx}
            data={_item}
            actionToAddMenu={({ productId }) => {
              onActionToAddMenu({ productId })
            }}
            setterRef={setMenuRefs}
          />
        ))}
      </>
    )
  }, [response?.dataCategory, onActionToAddMenu])

  const renderFloatingButton = useMemo(() => {
    return (
      <div className='fixed bottom-0 z-50 w-full max-w-md bg-gradient-to-t from-[#060D2C]/100 via-[#060D2C]/100 to-[#060D2C]/0 py-6'>
        <COMPONENT.FloatingMenu
          isHaveBill={!!hangingData?.[0]?.carts?.[0]?.cartId && !!hangingData?.[1]?.carts?.[0]?.cartId}
          actionOpen={() => {
            setIsActiveMenu(true)
          }}
          actionCancel={() => {
            MutationDeleteCart.mutate({
              cartIds: [hangingData?.[0]?.carts?.[0]?.cartId]
            })
            router.push({
              pathname: baseUrl + navigation.VIEW_ORDER,
              query: { cartId: hangingData?.[1]?.carts?.[0]?.cartId }
            })
          }}
          loadingCancel={MutationDeleteCart.isLoading}
        />

        {hangingData?.[0]?.carts?.length ? (
          <COMPONENT.FloatingHangingCart
            data={hangingData?.[0]}
            actionOrderNow={() => {
              router.push(
                {
                  pathname: baseUrl + navigation.VIEW_SUMMARY,
                  query: { cartId: hangingData?.[0]?.carts?.[0]?.cartId }
                },
                undefined,
                { shallow: true, scroll: true }
              )
            }}
          />
        ) : hangingData?.[1]?.carts?.length ? (
          <COMPONENT.FloatingHangingBill
            data={hangingData?.[1]}
            actionOrderNow={() => {
              setIsActiveFlaggingBill(true)
            }}
          />
        ) : null}
      </div>
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseUrl, hangingData, router])

  const renderPopup = useMemo(() => {
    return (
      <>
        <COMPONENT.PopUpFirstPage
          isOpen={!isStaySplashScreen && !isStay && !isSkip && !isMember}
          brandId={response?.brandId}
          outletId={outletId}
          actionClose={() => {
            setIsStay(true)
            CoreUtilsCookies.setCookie('isStaySplashScreen', 'true')
            CoreUtilsCookies.setCookie('isStayDownloadFooma', 'true')
          }}
        />
        <COMPONENT.PopUpFirstPageInputNumber
          isOpen={!isSkip && !isSkipPhoneNumber && !isMember && isStay}
          transId={transId}
          companyCode={companyCode}
          branchCode={branchCode}
          actionClose={() => {
            setIsSkip(true)
            CoreUtilsCookies.setCookie('isSkipPhoneNumber', 'true')
          }}
        />

        <COMPONENT.PopupMenu
          isOpen={isActiveMenu}
          activeMenu={activeMenu}
          data={response?.dataCategory || []}
          actionClose={() => {
            setIsActiveMenu(false)
          }}
          actionSelect={_val => {
            setIsActiveMenu(false)

            window.scrollTo({
              top: menuRefs?.[_val?.replaceAll(' ', '_')]?.current?.offsetTop - 144,
              left: 0,
              behavior: 'smooth'
            })
          }}
        />

        <COMPONENT.PopupFlaggingBill
          isOpen={isActiveFlaggingBill}
          potencyCoin={response?.visitPurpose !== 'dineIn' ? 0 : potencyCoin || 0}
          actionClose={() => {
            setIsActiveFlaggingBill(false)
          }}
          actionToBill={() => {
            router.push({
              pathname: baseUrl + navigation.VIEW_ORDER,
              query: { cartId: hangingData?.[1]?.carts?.[0]?.cartId }
            })
          }}
        />
      </>
    )
  }, [
    isSkip,
    isSkipPhoneNumber,
    isMember,
    transId,
    companyCode,
    branchCode,
    isStaySplashScreen,
    isStay,
    isActiveMenu,
    activeMenu,
    response?.dataCategory,
    response?.visitPurpose,
    isActiveFlaggingBill,
    potencyCoin,
    response?.brandId,
    outletId,
    menuRefs,
    router,
    baseUrl,
    hangingData
  ])

  const renderMain = useMemo(() => {
    return (
      <div>
        {SnapshotMenuDineIn?.isLoading && <COMPONENT.LoadingLottie />}

        <COMPONENT.BaseContainer className='pb-36'>
          <COMPONENT.AlertDownload isScrolled={!!scrollWidth} />

          <COMPONENT.HeaderMenu
            activeMenu={activeMenu}
            brandLogo={response?.brandLogo}
            outletName={response?.outletName}
            isScrolled={scrollWidth}
            onClickCart={onClickCart}
            onSearch={onClickSearch}
            actionOpenMenu={() => {
              setIsActiveMenu(true)
            }}
          />

          <COMPONENT.PromoGeneral classNames='mt-5' />

          <COMPONENT.BannerMenu
            data={favoriteData}
            actionToAddMenu={({ productId }) => {
              onActionToAddMenu({ productId })
            }}
          />

          {renderPromo}

          {renderRecomendation}

          {renderCategory}

          {renderFloatingButton}
        </COMPONENT.BaseContainer>

        {renderPopup}
      </div>
    )
  }, [
    SnapshotMenuDineIn?.isLoading,
    scrollWidth,
    activeMenu,
    response?.brandLogo,
    response?.outletName,
    onClickCart,
    onClickSearch,
    favoriteData,
    renderPromo,
    renderRecomendation,
    renderCategory,
    renderFloatingButton,
    renderPopup,
    onActionToAddMenu
  ])

  return renderMain
}

export default Page
