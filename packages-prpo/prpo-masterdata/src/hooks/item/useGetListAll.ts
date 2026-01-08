import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import { IApiResponseMDItem } from '../../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters?: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting?: SortingState | []
  paramUrl: any
}

const useGetListAll = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, paramUrl } = props

  const data = useQuery<IApiResponseMDItem>(
    ['masterdata-item-all', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1
      }

      const { data: axiosData } = await services.mdItemGetListAll(filter, paramUrl)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListAll
