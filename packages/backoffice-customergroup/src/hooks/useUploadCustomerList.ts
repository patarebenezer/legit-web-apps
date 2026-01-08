import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  urlUpload?: any
}

const useUploadCustomerList = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, urlUpload } = props

  const data = useQuery(
    [
      'customer-list-upload-table-data',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      urlUpload
    ],
    async () => {
      const filter = {
        idUrl: urlUpload === '' ? null : urlUpload,
        search: globalFilter === '' ? null : globalFilter,
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex
      }

      const { data: axiosData } = await services.OnrequestUploadCustomerList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useUploadCustomerList
