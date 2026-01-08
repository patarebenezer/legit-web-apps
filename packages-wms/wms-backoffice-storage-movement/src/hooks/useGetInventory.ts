import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { AxiosError } from 'axios'
import type { TApiInventoryResponse } from 'src/types'

type TParams = {
  uniqueCode: string
  masterWarehouseId: number
}

const useGetInventory = () => {
  const data = useMutation<TApiInventoryResponse, AxiosError, TParams>(async (props: TParams) => {
    const { masterWarehouseId, uniqueCode } = props
    const response = await services.getInventoryProduct(uniqueCode, masterWarehouseId)
    if (response?.status !== 200) return Promise.reject('Error while getting inventory')
    return response.data
  })

  return data
}

export default useGetInventory
