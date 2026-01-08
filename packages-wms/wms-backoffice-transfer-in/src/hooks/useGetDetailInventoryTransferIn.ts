import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { IApiTransferInInventoryDetailResponse } from 'src/types'

type TParams = {
  transferInInventoryId: string
}

const useGetDetailInventoryTransferIn = (params: TParams) => {
  const data = useQuery<IApiTransferInInventoryDetailResponse>(
    ['transfer-in-detail-inventory'],
    async () => {
      const { data: axiosData } = await services.transferInOnRequestGetDetailInventory(params.transferInInventoryId)
      return axiosData
    },
    {
      retry: false,
      enabled: !!params.transferInInventoryId,
      cacheTime: 0
    }
  )

  return data
}

export default useGetDetailInventoryTransferIn
