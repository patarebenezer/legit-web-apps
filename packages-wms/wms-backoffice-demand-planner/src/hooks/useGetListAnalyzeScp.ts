import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseListAnalyze } from '../types'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  search: string
  pagination: PaginationState
}

const useGetListAnalyzeScp = (props: IProps) => {
  const { pagination, search } = props

  const data = useQuery<IApiResponseListAnalyze>(
    ['demand-planner-list-analyze-scp', pagination.pageIndex, pagination.pageSize, search],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        search: search
      }

      const { data: axiosData } = await services.getListDataAnalyzeScp(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListAnalyzeScp
