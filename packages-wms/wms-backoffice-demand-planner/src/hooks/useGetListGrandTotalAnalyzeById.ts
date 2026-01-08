import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IPropsGetListGrandTotalAnalyzeById, IApiGetListGrandTotalAnalyzeByIdResponse } from 'src/types'

const useGetListGrandTotalAnalyzeById = (props: IPropsGetListGrandTotalAnalyzeById) => {
  const data = useQuery<IApiGetListGrandTotalAnalyzeByIdResponse>(
    ['demand-planner-grand-total-analyze-list', props], // format brand-table-data it namaModule-table-listData
    async () => {
      const response = await services.demandPlannerOnRequestGetListGrandTotalAnalyzeById(props)
      if (![200, 201].includes(response?.status)) {
        return Promise.reject('An error occurred while fetching grand total analyze data')
      }
      return response.data
    },
    {
      keepPreviousData: true
    }
  )
  return data
}

export default useGetListGrandTotalAnalyzeById
