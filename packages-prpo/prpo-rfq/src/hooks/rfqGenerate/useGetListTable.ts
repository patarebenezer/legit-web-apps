import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import { IApiResponseRfqGenerateList } from '../../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  // uploadFrom: string
  // uploadTo: string
  site_code: string
  req_num: number
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, site_code, req_num } = props

  const data = useQuery<IApiResponseRfqGenerateList>(
    ['rfqGenerate-list', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting, req_num],
    async () => {
      if (req_num === 0) {
        return []
      }
      const filter = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1
      }

      const { data: axiosData } = await services.rfqGetList(site_code, req_num, filter)

      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
