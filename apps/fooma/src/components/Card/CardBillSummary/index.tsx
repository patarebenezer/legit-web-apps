import clsx from 'classnames'
import { SetStateAction, Dispatch } from 'react'
import * as COMPONENT from '@components/index'
import { CoreUtilsNumbro } from '@fooma/utils'

type Variant = {
  variantName: string
  variantPrice: number
  variantId: number
}
interface Item {
  id: string
  qty: number
  productName: string
  name?: string
  price?: number
  showPrice: number
  choosenVariants: Variant[]
  responseMyOrderItemVariantOASs?: any
  isCancelled: boolean
  note: string
}

type OrderList = {
  orderList: Item[]
  expand: boolean
  setExpand: Dispatch<SetStateAction<boolean>>
  limit?: number
}

const CardOrderSummary: React.FC<OrderList> = ({ orderList = [], expand, setExpand }) => {
  return (
    <COMPONENT.CardContainer>
      <div className='px-5 pt-5'>
        <COMPONENT.TextL variant='white/80' type='bold'>
          Order Summary
        </COMPONENT.TextL>
      </div>
      <div className={clsx('px-5 space-y-4 relative', expand ? 'py-5' : 'pt-5 pb-10')}>
        {orderList
          ?.filter(item => item.isCancelled === false)
          ?.slice(0, expand ? orderList?.length : 5)
          ?.map((_cart, _idx) => (
            <div className='w-full flex gap-1' key={_idx}>
              <div className='w-7 flex-none'>
                <COMPONENT.TextM variant='dandelion/500' type='bold'>
                  {_cart?.qty}x
                </COMPONENT.TextM>
              </div>
              <div className='w-full grid grid-cols-1 gap-1'>
                <div className='flex justify-between'>
                  <COMPONENT.TextM variant='white/100' type='medium'>
                    {_cart?.productName ?? _cart?.name}
                  </COMPONENT.TextM>
                  <div className='w-[88px] text-right flex-none whitespace-nowrap'>
                    <COMPONENT.TextS variant='white/100' type='bold'>
                      {`Rp ${CoreUtilsNumbro.default.formatCurrency(
                        _cart?.showPrice?.toString() ?? (_cart?.price?.toString() || '0')
                      )}`}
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
                  {_cart?.responseMyOrderItemVariantOASs?.map((_variant: any, _index: any) => (
                    <div key={_variant?.id} className='flex justify-between'>
                      <div className='flex gap-1'>
                        <COMPONENT.TextS variant='dandelion/500' type='medium'>
                          {_variant?.qty}x
                        </COMPONENT.TextS>
                        <COMPONENT.TextS variant='white/50' type='regular'>
                          {_variant?.variantName}
                        </COMPONENT.TextS>
                      </div>
                      <div className='w-[88px] text-right flex-none whitespace-nowrap'>
                        <COMPONENT.TextS variant='white/50' type='regular'>
                          {_variant?.variantPrice > 0
                            ? `Rp ${CoreUtilsNumbro.default.formatCurrency(
                                (_variant?.variantPrice * _variant?.qty)?.toString() || '0'
                              )}`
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
        {!expand && orderList.length > 5 && orderList.some(item => item.isCancelled === false) && (
          <div
            onClick={() => setExpand(true)}
            className='absolute bottom-0 left-0 right-0 bg-white-50 z-10 w-full flex justify-center h-20 items-end pb-4 rounded-2xl'
            style={{ background: 'linear-gradient(0deg, #131937 50%, rgba(19, 25, 55, 0) 100%)' }}
          >
            <COMPONENT.TextS variant='scl-green/100' type='regular'>
              See More
            </COMPONENT.TextS>
          </div>
        )}
      </div>
    </COMPONENT.CardContainer>
  )
}

export default CardOrderSummary
