import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiDetailGoodsReceiveInformation } from 'src/types'

type IProps = {
  purchaseOrderId: string
}

const useGetDetailGoodsReceive = (props: IProps) => {
  const { purchaseOrderId } = props

  const data = useQuery<IApiDetailGoodsReceiveInformation>(
    ['goods-receive-detail-multi', purchaseOrderId ? purchaseOrderId : 'empty'],
    async () => {
      const response = await services.getDetailInformation(purchaseOrderId)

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
