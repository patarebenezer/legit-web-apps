import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

/* Type Imports */
import type { TApiGetPrintDataForTempSubmittedInventoryResponse } from 'src/types'

const useGetTempInventoryQr = () => {
  const data = useMutation<TApiGetPrintDataForTempSubmittedInventoryResponse, unknown, string>(
    async transferReturnInventoryTempId => {
      const { data: axiosData } =
        await services.returnInOnRequestGetDetailInventoryPrintTemp(transferReturnInventoryTempId)
      return axiosData
    }
  )
  return data
}

export default useGetTempInventoryQr
