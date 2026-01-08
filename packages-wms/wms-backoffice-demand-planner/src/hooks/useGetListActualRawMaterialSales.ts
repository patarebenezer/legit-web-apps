import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiGetListActualRawMaterialSalesResponse, IPropsGetListActualRawMaterialSales } from 'src/types'

const useGetListActualRawMaterialSales = (props?: IPropsGetListActualRawMaterialSales | null) => {
  const data = useQuery<IApiGetListActualRawMaterialSalesResponse>(
    ['demand-planner-actual-raw-material-sales-list', props || {}], // format brand-table-data it namaModule-table-listData
    async () => {
      const response = await services.demandPlannerOnRequestGetListActualRawMaterialSales(
        props as IPropsGetListActualRawMaterialSales
      )
      if (![200, 201].includes(response?.status)) {
        return Promise.reject('An error occurred while fetching actual raw material sales')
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

export default useGetListActualRawMaterialSales
