import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseListAnalyze } from '../types'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  search: string
  pagination: PaginationState
}

const useGetListAnalyzedForecast = (props: IProps) => {
  const { pagination, search } = props

  const data = useQuery<IApiResponseListAnalyze>(
    ['demand-planner-list-analyze', pagination.pageIndex, pagination.pageSize, search],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        search: search
      }

      const { data: axiosData } = await services.demandPlannerOnRequestGetListAnalyzedForecast(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListAnalyzedForecast
