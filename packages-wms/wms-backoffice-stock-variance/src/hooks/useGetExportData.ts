import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { AxiosError } from 'axios'

interface IParams {
  inventoryAdjustmentId: string
}

const useGetExportData = () => {
  const data = useMutation<Blob, AxiosError, IParams>(async (payload: IParams) => {
    const { inventoryAdjustmentId } = payload
    const response = await services.getExportData(inventoryAdjustmentId)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useGetExportData
