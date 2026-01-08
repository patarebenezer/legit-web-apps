import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import { IApiResponseRfqGenerateListExst } from '../../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  // uploadFrom: string
  // uploadTo: string
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListRfqLines = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting } = props

  const data = useQuery<IApiResponseRfqGenerateListExst>(
    ['rfqGenerate-list', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1
      }

      const { data: axiosData } = await services.poReportGetList(filter)

      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListRfqLines
