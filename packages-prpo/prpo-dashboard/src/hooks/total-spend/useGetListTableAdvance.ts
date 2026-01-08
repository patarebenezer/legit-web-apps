import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  siteCode: string
  startDate: string
  endDate: string
  Werehouse: any
  Vendor: any
  Item: any
  Division: any
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const {
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    siteCode,
    startDate,
    endDate,
    Werehouse,
    Item,
    Vendor,
    Division
  } = props

  const data = useQuery<any>(
    [
      `total-spend-advance`,
      siteCode,
      startDate,
      endDate,
      Werehouse,
      Item,
      Vendor,
      Division,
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
        whse: Werehouse?.map((object: any) => `${object.code}`).toString(),
        item: Item?.map((object: any) => `${object.code}`).toString(),
        vendor: Vendor?.map((object: any) => `${object.code}`).toString(),
        division: Division?.map((object: any) => `${object.code}`).toString(),
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1
      }

      const { data: axiosData } =
        filter.site_code !== undefined ? await services.mdTotalSpendGetListAdvance(filter) : { data: [] }
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
