import { useQuery } from '@tanstack/react-query'
import * as services from '../../../service/index'
import { IApiResponseVendorPricing } from '../../../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  // uploadFrom: string
  // uploadTo: string
  site_code: string
  rfq_num: number
  rfq_line: number
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, site_code, rfq_num, rfq_line } = props

  const data = useQuery<any>(
    [
      'vendorPricing-list',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      rfq_num,
      rfq_line
    ],
    async () => {
      const filter = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1
      }

      const { data: axiosData } = await services.vendorPricingGetList(site_code, rfq_num, rfq_line, filter)

      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
