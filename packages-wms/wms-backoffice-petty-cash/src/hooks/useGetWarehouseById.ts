import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

import type { TApiWarehouseById, TParamsWarehouseById } from 'src/types'

const useGetWarehouseById = (params: TParamsWarehouseById) => {
  const data = useQuery<TApiWarehouseById>(
    ['petty-cash-list-warehouse', params],
    async () => {
      const { data: axiosData } = await services.getWarehouseById(params)
      return axiosData
    },
    {
      refetchOnWindowFocus: false,
      cacheTime: 0
    }
  )

  return data
}

export default useGetWarehouseById
