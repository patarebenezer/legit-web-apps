/* Third Party Imports */
import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { TParamsGetListTempSubmittedInventory, TApiListTempSubmittedInventoryResponse } from 'src/types'

const useGetListTempSubmittedInventory = (params: TParamsGetListTempSubmittedInventory) => {
  const { transferInInventoryId } = params

  const data = useQuery<TApiListTempSubmittedInventoryResponse>(
    ['return-in-list-temp-submitted-inventory', params], // format brand-table-data it namaModule-table-listData
    async () => {
      const { data: axiosData } = await services.returnInOnRequestGetListTempSubmittedInventory(params)
      return axiosData
    },
    {
      enabled: !!transferInInventoryId,
      cacheTime: 0
    }
  )
  return data
}

export default useGetListTempSubmittedInventory
