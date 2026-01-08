import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiGetListActualSalesResponse, IPropsGetListActualSales } from 'src/types'

const useGetListActualSales = (props?: IPropsGetListActualSales | null) => {
  const data = useQuery<IApiGetListActualSalesResponse>(
    ['demand-planner-actual-sales-list', props || {}], // format brand-table-data it namaModule-table-listData
    async () => {
      const response = await services.demandPlannerOnRequestGetListActualSales(props as IPropsGetListActualSales)
      if (![200, 201].includes(response?.status)) {
        return Promise.reject('An Error Occurred While Fetching Actual Sales')
      }
      return response.data
    },
    {
      retry: false,
      enabled: !!props?.period,
      cacheTime: 0
    }
  )
  return data
}

export default useGetListActualSales
