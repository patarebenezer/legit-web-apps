import * as services from 'src/service'
import { useMutation } from '@tanstack/react-query'

/* Type Imports */
import type { TParamsGetMiscOutInventory } from 'src/types'

const useGetInventory = () => {
  const data = useMutation(async (params: TParamsGetMiscOutInventory) => {
    const response = await services.getMiscOutInventory(params)
    if (response?.status !== 200) return Promise.reject('Error Getting Inventory')
    return response.data
  })

  return data
}

export default useGetInventory
