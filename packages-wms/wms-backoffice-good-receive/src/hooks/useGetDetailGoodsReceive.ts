import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IPropsGetDetailGoodsReceive, IApiDetailGoodsReceive } from 'src/types'

const useGetDetailGoodsReceive = (props: IPropsGetDetailGoodsReceive) => {
  const { purchaseOrderId, masterProductId } = props

  const data = useQuery<IApiDetailGoodsReceive>(
    ['goods-receive-detail', purchaseOrderId ? purchaseOrderId : 'empty', masterProductId ? masterProductId : 'empty'],
    async () => {
      const response = await services.goodsReceiveOnRequestGetDetail(props)
      if (response?.status !== 200) return Promise.reject('Error while getting goods receive detail')
      const products = (response.data as IApiDetailGoodsReceive).data.products
      const isMarkedAsEmpty = products.length === 1 && products[0].gRPOProductId == null
      if (masterProductId && isMarkedAsEmpty) {
        return {
          data: {
            ...response.data.data,
            products: []
          }
        }
      }
      return response.data
    },
    {
      enabled: Boolean(purchaseOrderId),
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailGoodsReceive
