import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { AxiosError } from 'axios'
import type { IApiInventoryResponse, TParamsGetProductByBasketCode } from 'src/types'

const useGetInventory = () => {
  const data = useMutation<IApiInventoryResponse, AxiosError, TParamsGetProductByBasketCode>(async params => {
    const response = await services.jobPickListOnRequestGetInventory(params)
    if (response?.status !== 200) return Promise.reject('Error while getting inventory')
    return response.data
  })

  return data
}

export default useGetInventory
