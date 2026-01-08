/* Third Party Imports */
import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { TApiTransferInGetListSubmittedTempDataResponse } from 'src/types'

type TParams = {
  transferOutInventoryId: string
}

const useGetListSubmittedTempData = (params: TParams) => {
  const { transferOutInventoryId } = params

  const data = useQuery<TApiTransferInGetListSubmittedTempDataResponse>(
    ['transfer-in-list-submitted-temp-data', params], // format brand-table-data it namaModule-table-listData
    async () => {
      const { data: axiosData } = await services.transferInOnRequestGetListSubmittedTempData(transferOutInventoryId)
      return axiosData
    },
    {
      enabled: !!transferOutInventoryId,
      cacheTime: 0
    }
  )
  return data
}

export default useGetListSubmittedTempData
