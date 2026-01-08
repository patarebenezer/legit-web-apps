import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
// import { IApiResponseRfqItemList } from '../../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
// import { useAppSelector } from 'prpo/src/hooks/useStore'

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
  // const userData = useAppSelector((state: any) => state?.auth?.userData)

  const { columnFilters, globalFilter, pagination, sorting, site_code, req_num } = props

  const data = useQuery<any>(
    ['rfqItem-list', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1
      }
      const { data: axiosData } = await services.rfqGetList(site_code, req_num, filter)
      return axiosData
    }
  )
  return data
}

export default useGetListTable
