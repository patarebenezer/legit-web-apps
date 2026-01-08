import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import { IApiResponseMDItem } from '../../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting } = props

  const data = useQuery<IApiResponseMDItem>(
    ['vendor-rank', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter: any = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1
      }

      columnFilters.map(e => {
        e.id == 'item_code'
          ? (filter.search_item_code = e.value)
          : e.id == 'item_name'
          ? (filter.search_item_name = e.value)
          : e.id == 'vendor_code'
          ? (filter.search_vendor_code = e.value)
          : e.id == 'vendor_name'
          ? (filter.search_vendor_name = e.value)
          : e.id == 'site_code'
          ? (filter.search_site_code = e.value)
          : e.id == 'whse_code'
          ? (filter.search_whse_code = e.value)
          : e.id == 'uom'
          ? (filter.search_uom = e.value)
          : (filter.search_vendor_rank = e.value)
      })

      const { data: axiosData } = await services.mdVendorRankGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
