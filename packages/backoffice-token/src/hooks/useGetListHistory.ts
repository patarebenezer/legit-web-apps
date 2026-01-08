import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { ColumnFiltersState, PaginationState } from '@tanstack/react-table'
import { toString, head } from 'lodash'

interface IProps {
  tokenId: string
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
}

const useGetListHistory = (props: IProps) => {
  const { tokenId, globalFilter, pagination, columnFilters } = props

  return useQuery(
    ['token-history-list', globalFilter, pagination.pageIndex, pagination.pageSize, columnFilters],
    async () => {
      const filter = {
        ...(toString(head(columnFilters.filter(x => x.id === 'transactionDate'))?.value)
          ? { date: toString(head(columnFilters.filter(x => x.id === 'transactionDate'))?.value) }
          : {}),
        limit: pagination.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination.pageIndex,
        ...(toString(head(columnFilters.filter(x => x.id === 'paymentMethodName'))?.value)
          ? {
              paymentName: toString(head(columnFilters.filter(x => x.id === 'paymentMethodName'))?.value)
            }
          : {}),
        ...(globalFilter ? { search: globalFilter } : {}),
        sortBy: 'desc',
        ...(toString(head(columnFilters.filter(x => x.id === 'status'))?.value)
          ? { status: toString(head(columnFilters.filter(x => x.id === 'status'))?.value) }
          : {}),
        ...(toString(head(columnFilters.filter(x => x.id === 'transactionType'))?.value)
          ? { transactionType: toString(head(columnFilters.filter(x => x.id === 'transactionType'))?.value) }
          : {})
      }

      const { data: axiosData } = await services.tokenOnrequestGetListHistory(tokenId, filter)
      return axiosData
    },
    {
      keepPreviousData: true,
      enabled: Boolean(tokenId)
    }
  )
}

export default useGetListHistory
