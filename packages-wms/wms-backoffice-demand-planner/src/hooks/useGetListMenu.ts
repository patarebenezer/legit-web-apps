import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'
import orderBy from 'lodash/orderBy'

import type { IApiGetListMenuResponse } from 'src/types'

const useGetListMenu = () => {
  const data = useQuery<IApiGetListMenuResponse>(
    ['demand-planner-menu-list'], // format brand-table-data it namaModule-table-listData
    async () => {
      const response = await services.demandPlannerOnRequestGetListMenu()
      if (![200, 201].includes(response?.status)) {
        return Promise.reject('An error occurred while fetching menus')
      }
      return {
        data: orderBy(response.data.data, [o => o.toLowerCase()])
      }
    },
    {
      cacheTime: 0
    }
  )
  return data
}

export default useGetListMenu
