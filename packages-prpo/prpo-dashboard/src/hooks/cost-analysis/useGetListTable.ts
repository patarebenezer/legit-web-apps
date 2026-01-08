import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  siteCode: string
  startDate: string
  based: number
  endDate: string
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, siteCode, startDate, endDate, based } = props

  const data = useQuery<any>(
    [
      `cost-analysis-${based}`,
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      siteCode,
      startDate,
      endDate,
      based
    ],
    async () => {
      const filter = {
        site_code: siteCode,
        // startdate: startDate,
        enddate: endDate,
        based: based,
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1
      }

      const { data: axiosData } =
        startDate !== '' && endDate !== '' ? await services.mdCostAnalysisGetList(filter) : { data: [] }
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
