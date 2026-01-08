import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  siteCode: string
  startDate: string
  endDate: string
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, siteCode, startDate, endDate } = props

  const data = useQuery<any>(
    [
      'vendor-performance',
      siteCode,
      startDate,
      endDate,
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting
    ],
    async () => {
      const filter = {
        site_code: siteCode,
        startdate: startDate,
        enddate: endDate,
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1
      }

      const { data: axiosData } =
        startDate !== '' && endDate !== '' ? await services.mdVendorPerformanceGetList(filter) : { data: [] }
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
