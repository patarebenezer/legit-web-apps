import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { ColumnFiltersState, PaginationState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  widgetId: number
  widgetDetailId: number
}

const useGetListTableBundle = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, widgetId, widgetDetailId } = props

  const data = useQuery(
    [
      'widget-bundle-list-table-data',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      widgetId,
      widgetDetailId
    ],
    async () => {
      const filter = {
        limit: pagination.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination.pageIndex,
        search: globalFilter,
        sortBy: 'desc'
      }

      const { data: axiosData } = await services.widgetBundleListOnrequestGetList(filter, widgetId, widgetDetailId)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTableBundle
