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
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting } = props

  const data = useQuery<IApiResponse>(
    [
      'widget-table-data', // format widget-table-data it namaModule-table-listData
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting
    ],
    async () => {
      const filter = {
        widgetType: toString(head(columnFilters.filter(x => x.id === 'widgetType'))?.value) ?? '',
        position: toString(head(columnFilters.filter(x => x.id === 'position'))?.value) ?? null,
        status: toString(head(columnFilters.filter(x => x.id === 'isActive'))?.value) ?? '',
        search: globalFilter,
        validFrom: toString(head(columnFilters.filter(x => x.id === 'validFrom'))?.value) ?? '',
        validTo: toString(head(columnFilters.filter(x => x.id === 'validTo'))?.value) ?? '',
        limit: pagination.pageSize,
        page: pagination.pageIndex
      }

      const { data: axiosData } = await services.widgetOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
