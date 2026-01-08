import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse } from '../types'
import type { PaginationState } from '@tanstack/react-table'
interface IProps {
  globalFilter: string
  pagination: PaginationState
}

const useGetListTable = (props: IProps) => {
  const { globalFilter, pagination } = props

  return useQuery<IApiResponse>(
    ['activity-list', globalFilter, pagination.pageIndex, pagination.pageSize],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        ...(globalFilter ? { search: globalFilter } : {})
      }

      const { data } = await services.arOnrequestGetList(filter)
      return data
    }
  )
}

export default useGetListTable
