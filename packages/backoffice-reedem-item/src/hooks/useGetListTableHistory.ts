import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseHistory } from '../types'
import type { PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  reedemItemId: string
}

const useGetListTableHistroy = (props: IProps) => {
  const { globalFilter, pagination, sorting, reedemItemId } = props

  const data = useQuery<IApiResponseHistory>(
    ['history-table-data', globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        search: globalFilter,
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex
      }

      const { data: axiosData } = await services.rafflesOnRequestHistoryTable(reedemItemId, filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTableHistroy
