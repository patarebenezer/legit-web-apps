import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiDetailProductList } from 'src/types'

type IProps = {
  purchaseOrderId: string
}

const useGetDetailProductList = (props: IProps) => {
  const { purchaseOrderId } = props

  const data = useQuery<IApiDetailProductList>(
    ['goods-receive-detail-product-list', purchaseOrderId ? purchaseOrderId : 'empty'],
    async () => {
      const response = await services.getDetailProductList(purchaseOrderId)

      return response.data
    },
    {
      enabled: Boolean(purchaseOrderId),
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailProductList
