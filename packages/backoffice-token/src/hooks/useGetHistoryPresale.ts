import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { ColumnFiltersState, PaginationState } from '@tanstack/react-table'
import { toString, head } from 'lodash'

interface IProps {
  presaleProgramId: string
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  type: string
}

const useGetHistoryPresale = (props: IProps) => {
  const { presaleProgramId, globalFilter, pagination, columnFilters, type } = props

  return useQuery(
    ['presale-history-list', globalFilter, pagination.pageIndex, pagination.pageSize, columnFilters],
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
          : {}),
        presaleProgramId: type === 'VOUCHER' ? presaleProgramId : undefined
      }

      let historyData

      if (type === 'VOUCHER') {
        const { data: historyVoucher } = await services.presaleOnrequestGetVoucherHistory(filter)
        historyData = historyVoucher
      } else {
        const { data: historyCoupon } = await services.presaleOnrequestGetHistory(presaleProgramId, filter)
        historyData = historyCoupon
      }

      return historyData
    },
    {
      keepPreviousData: true,
      enabled: Boolean(presaleProgramId)
    }
  )
}

export default useGetHistoryPresale
