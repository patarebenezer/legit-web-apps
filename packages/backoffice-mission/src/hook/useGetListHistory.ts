import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  missionID: string
}

const useGetListHistory = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, missionID } = props

  const data = useQuery(
    ['history-list-table-data', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        limit: pagination.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination.pageIndex,
        search: globalFilter,
        sortBy: 'desc'
      }

      const { data: axiosData } = await services.missionOnRequestListHistory(missionID, filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListHistory
