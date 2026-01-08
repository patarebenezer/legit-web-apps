import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IPropsGetListDataAllAnalyzeById, IApiGetListDataAllAnalyzeByIdResponse } from 'src/types'

const useGetListDataAllAnalyzeById = (props: IPropsGetListDataAllAnalyzeById) => {
  const data = useQuery<IApiGetListDataAllAnalyzeByIdResponse>(
    ['demand-planner-data-branch-analyze-list', props], // format brand-table-data it namaModule-table-listData
    async () => {
      try {
        const response = await services.demandPlannerOnRequestGetListDataAllAnalyzeById(props)
        return response.data
      } catch (error: any) {
        return Promise.reject(error?.response?.data)
      }
    },
    {
      keepPreviousData: true,
      retry: (_, error: any) => !!(error?.message === 'IN_PROGRESS'),
      retryDelay: 30000
    }
  )
  return data
}

export default useGetListDataAllAnalyzeById
