import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiGetListBrandResponse, IPropsGetListBrand } from 'src/types'

const useGetListBrand = (props?: Partial<IPropsGetListBrand> | null) => {
  const data = useQuery<IApiGetListBrandResponse>(
    ['demand-planner-brand-list', props || {}], // format brand-table-data it namaModule-table-listData
    async () => {
      const filter: IPropsGetListBrand = {
        limit: 100,
        pageIndex: 0,
        orderBy: 'createdAt',
        sortBy: 'desc',
        ...(props || {})
      }

      const response = await services.demandPlannerOnRequestGetListBrand(filter)
      if (![200, 201].includes(response?.status)) {
        return Promise.reject('An error occurred while fetching brand list')
      }
      return response.data
    },
    {
      cacheTime: 0
    }
  )
  return data
}

export default useGetListBrand
