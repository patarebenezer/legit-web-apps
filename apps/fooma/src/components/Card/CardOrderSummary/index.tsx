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
  isDetail?: boolean
}

const CardOrderSummary: React.FC<OrderList> = ({ orderList = [], expand, setExpand, limit = 5, isDetail }) => {
  const getOrderList = () => {
    return !expand && orderList.length > limit ? orderList.slice(limit) : orderList
  }

  return (
    <COMPONENT.CardContainer>
      <div className='px-5 pt-5'>
        <COMPONENT.TextL variant='white/80' type='bold'>
          {isDetail ? 'Order Summary' : 'Your Order'} ({orderList?.length})
        </COMPONENT.TextL>
      </div>
      <div className='px-5 space-y-4 pt-3 pb-5 relative'>
        {getOrderList().map((item, index) => (
          <div className='flex justify-between items-start gap-2' key={index}>
            <div className='flex items-start space-x-4'>
              <div className=''>
                <COMPONENT.TextM
                  variant={item?.isCancelled ? 'white/50' : 'dandelion/500'}
                  type='bold'
                  strikethrough={item?.isCancelled}
                >
                  {item.qty}x
                </COMPONENT.TextM>
              </div>
              <div className='space-y-1'>
                <COMPONENT.TextS
                  variant={item?.isCancelled ? 'white/50' : 'white/100'}
                  type='regular'
                  strikethrough={item?.isCancelled}
                >
                  {item.productName ?? item?.name}
                </COMPONENT.TextS>
                {item.choosenVariants?.length > 0 &&
                  item?.choosenVariants?.map((v: Variant) => (
                    <COMPONENT.TextS
                      key={v.variantId}
                      variant={item?.isCancelled ? 'white/30' : 'white/50'}
                      type='regular'
                      strikethrough={item?.isCancelled}
                    >
                      {v.variantName}
                    </COMPONENT.TextS>
                  ))}
                {item.responseMyOrderItemVariantOASs?.length > 0 &&
                  item?.responseMyOrderItemVariantOASs?.map((v: any, i: any) => {
                    return (
                      <>
                        <div className='flex justify-between gap-2' key={i}>
                          <div className='flex items-start space-x-2'>
                            <COMPONENT.TextS
                              key={v.id}
                              variant={item?.isCancelled ? 'white/30' : 'white/50'}
                              type='regular'
                              strikethrough={item?.isCancelled}
                            >
                              {v.variantName}
                            </COMPONENT.TextS>
                          </div>
                        </div>
                      </>
                    )
                  })}
                {item?.note && (
                  <COMPONENT.TextS
                    variant={item?.isCancelled ? 'white/30' : 'white/50'}
                    type='regular'
                    strikethrough={item?.isCancelled}
                  >
                    Notes: {item?.note}
                  </COMPONENT.TextS>
                )}
              </div>
            </div>
            <div className='flex space-x-4 whitespace-nowrap'>
              <COMPONENT.TextS
                variant={item?.isCancelled ? 'white/50' : 'white/100'}
                type='regular'
                strikethrough={item?.isCancelled}
              >
                {`Rp ${CoreUtilsNumbro.default.formatCurrency(
                  item.showPrice?.toString() ?? (item?.price?.toString() || '0')
                )}`}
              </COMPONENT.TextS>
            </div>
          </div>
        ))}
        {!expand && getOrderList().length <= limit && orderList.length > limit && (
          <div
            onClick={() => setExpand(true)}
            className='absolute bottom-0 left-0 right-0 bg-white-50 z-10 w-full flex justify-center h-20 items-end pb-4 rounded-2xl'
            style={{ background: 'linear-gradient(0deg, #131937 50%, rgba(19, 25, 55, 0) 100%)' }}
          >
            <COMPONENT.TextS variant='dandelion/400' type='regular'>
              See More
            </COMPONENT.TextS>
          </div>
        )}
      </div>
    </COMPONENT.CardContainer>
  )
}

export default CardOrderSummary
