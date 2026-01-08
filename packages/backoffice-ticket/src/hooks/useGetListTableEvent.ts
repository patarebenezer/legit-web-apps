import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { PaginationState } from '@tanstack/react-table'
interface IProps {
  globalFilter: string
  pagination: PaginationState
  id?: string
  name?: string
  createdAt?: string
  status?: string
}

const useGetListTableEvent = (props: IProps) => {
  const { globalFilter, pagination, id, name, createdAt, status } = props

  const data = useQuery(
    ['event-table-data', globalFilter, pagination.pageIndex, pagination.pageSize, id, name, createdAt, status],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        ...(globalFilter ? { search: globalFilter } : {}),
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        createdAt,
        id,
        name,
        status
      }

      const { data: axiosData } = await services.eventOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTableEvent
