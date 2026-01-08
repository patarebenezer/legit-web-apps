import { IPropsGetPaymentMethod } from '../types'
import { useQuery } from '@tanstack/react-query'
import type { PaginationState } from '@tanstack/react-table'
import * as services from '../service/index'

interface IProps {
  globalFilterPayment: string
  paginationPaymentMethod: PaginationState
  salesModeId?: any[] | undefined
  outletId?: any[] | undefined
}

const useGetPaymentMethod = (props: IProps) => {
  const { paginationPaymentMethod, globalFilterPayment, salesModeId, outletId } = props

  const data = useQuery(
    [paginationPaymentMethod.pageSize, paginationPaymentMethod.pageIndex, globalFilterPayment, salesModeId, outletId],

    async () => {
      const filter: IPropsGetPaymentMethod = {
        pageIndex: paginationPaymentMethod.pageIndex,
        pageSize: paginationPaymentMethod.pageSize,
        search: globalFilterPayment,
        salesModeIds: salesModeId,
        outletIds: outletId
      }

      return await services.dashboardSalesRequestListPaymentMethod(filter)
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetPaymentMethod
