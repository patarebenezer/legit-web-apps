import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiSubmitted } from 'src/types'

type IProps = {
  purchaseOrderId: string
}

const useGetSubmittedData = (props: IProps) => {
  const { purchaseOrderId } = props

  const data = useQuery<IApiSubmitted>(
    ['goods-receive-submitted-data', purchaseOrderId ? purchaseOrderId : 'empty'],
    async () => {
      const response = await services.getSubmittedData(purchaseOrderId)

      return response.data
    },
    {
      enabled: Boolean(purchaseOrderId),
      cacheTime: 0
    }
  )
  return data
}

export default useGetSubmittedData
