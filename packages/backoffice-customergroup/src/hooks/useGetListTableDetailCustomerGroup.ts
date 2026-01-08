import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  groupID: string
}

const useGetListTableDetailCustomerGroup = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, groupID } = props

  const data = useQuery(
    ['customer-list-table-data', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        limit: pagination.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination.pageIndex,
        search: globalFilter,
        sortBy: 'asc'
      }

      const { data: axiosData } = await services.coinsOnRequestListCoinSummaryDetail(groupID, filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTableDetailCustomerGroup
