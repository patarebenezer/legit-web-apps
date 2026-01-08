import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { PaginationState } from '@tanstack/react-table'
interface IProps {
  globalFilter: string
  pagination: PaginationState
  eventId: string
  date: any
  search: string
  onSearch: boolean
  status?: string
}

const useGetListTableEventTicketHistory = (props: IProps) => {
  const { globalFilter, pagination, eventId, date, search, onSearch, status } = props

  const data = useQuery(
    [
      'event-ticket-table-data-history',
      globalFilter,
      pagination.pageIndex,
      date,
      search,
      pagination.pageSize,
      eventId,
      status
    ],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        ...(search ? { search: search } : {}),
        ...(date ? { date: date } : {}),
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        status
      }

      const { data: axiosData } = await services.eventOnrequestGetListTicketHistory(filter, eventId)
      return axiosData
    },
    { enabled: Boolean(eventId) && onSearch === true }
  )
  return data
}

export default useGetListTableEventTicketHistory
