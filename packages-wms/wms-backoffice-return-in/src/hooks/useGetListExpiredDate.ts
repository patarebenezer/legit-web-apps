/* Third Party Imports */
import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { TApiListExpiredDateResponse } from 'src/types'

type TParams = {
  transferInInventoryId: string
}

const useGetListExpiredDate = (params: TParams) => {
  const { transferInInventoryId } = params

  const data = useQuery<TApiListExpiredDateResponse>(
    ['return-in-list-expired-date', params], // format brand-table-data it namaModule-table-listData
    async () => {
      const { data: axiosData } = await services.returnInOnRequestGetListExpiredDate(transferInInventoryId)
      return axiosData
    },
    {
      enabled: !!transferInInventoryId,
      cacheTime: 0
    }
  )
  return data
}

export default useGetListExpiredDate
