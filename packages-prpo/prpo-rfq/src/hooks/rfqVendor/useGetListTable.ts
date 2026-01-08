import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface IProps {
  // uploadFrom: string
  // uploadTo: string
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  rfq_num: any
  rfq_line: string | undefined
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, rfq_num, rfq_line } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<any>(
    [
      'rfqVendor-list',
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
        paged: false,
        PageNumber: pagination.pageIndex + 1
      }

      const paramurl = {
        site_code: userData.user_whse.default_site_code,
        rfq_num,
        rfq_line
      }
      if (rfq_line !== '') {
        const { data: axiosData } = await services.vendorPriceGetList(filter, paramurl)
        return axiosData.result
      } else {
        return []
      }
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
