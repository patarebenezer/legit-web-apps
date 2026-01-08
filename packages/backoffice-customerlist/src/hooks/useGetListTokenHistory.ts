import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  globalFilter: string
  pagination: PaginationState
  id: string
  eventId: string
}

const useGetListTokenHistory = (props: IProps) => {
  const { id, eventId, globalFilter, pagination } = props

  return useQuery(
    ['token-history', id, eventId, globalFilter, pagination.pageIndex, pagination.pageSize],
    async () => {
      const filter = {
        eventId,
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        ...(globalFilter ? { search: globalFilter } : {})
      }

      const { data } = await services.customerListOnrequestGetListToken(id, filter)
      return data
    },
    {
      enabled: Boolean(eventId)
    }
  )
}

export default useGetListTokenHistory
