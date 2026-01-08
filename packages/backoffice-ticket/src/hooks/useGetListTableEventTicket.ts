import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { PaginationState } from '@tanstack/react-table'
interface IProps {
  globalFilter: string
  pagination: PaginationState
  eventId: string
}

const useGetListTableEventTicket = (props: IProps) => {
  const { globalFilter, pagination, eventId } = props

  const data = useQuery(
    ['event-ticket-table-data', globalFilter, pagination.pageIndex, pagination.pageSize, eventId],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        ...(globalFilter ? { search: globalFilter } : {}),
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex
      }

      const { data: axiosData } = await services.eventOnrequestGetListTicket(filter, eventId)
      return axiosData
    },
    { enabled: Boolean(eventId) }
  )
  return data
}

export default useGetListTableEventTicket
