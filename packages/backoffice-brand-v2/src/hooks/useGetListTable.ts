import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { toString, head } from 'lodash'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  group: any[]
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, group } = props

  const data = useQuery<IApiResponse>(
    [
      'brand-table-data', // format brand-table-data it namaModule-table-listData
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      group
    ],
    async () => {
      const filter = {
        group: toString(head(columnFilters.filter(x => x.id === 'brandGroup'))?.value) ?? '',
        groups: group,
        status: toString(head(columnFilters.filter(x => x.id === 'isActive'))?.value) ?? '',
        search: globalFilter,
        limit: pagination.pageSize,
        page: pagination.pageIndex
      }

      const { data: axiosData } = await services.branchOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
