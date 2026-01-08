import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse } from '../types'
import type { PaginationState } from '@tanstack/react-table'
interface IProps {
  globalFilter: string
  pagination: PaginationState
  eventId: string
  tokenId: string
}

const useGetPresaleListTable = (props: IProps) => {
  const { globalFilter, pagination, eventId, tokenId } = props

  return useQuery<IApiResponse>(
    ['presale-list', globalFilter, pagination.pageIndex, pagination.pageSize],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        ...(globalFilter ? { search: globalFilter } : {})
      }

      const { data } = await services.presaleOnrequestGetList(tokenId, eventId, filter)

      return data.presalePrograms
    },
    {
      enabled: !!eventId
    }
  )
}

export default useGetPresaleListTable
