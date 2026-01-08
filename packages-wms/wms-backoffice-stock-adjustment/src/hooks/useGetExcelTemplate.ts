import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { AxiosError } from 'axios'

type IParams = {
  inventoryAdjustmentId: string
}

const useGetExcelTemplate = () => {
  const data = useMutation<Blob, AxiosError, IParams>(async (params: IParams) => {
    const response = await services.getExcelTemplate(params.inventoryAdjustmentId)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useGetExcelTemplate
