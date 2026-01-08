import { useQuery } from '@tanstack/react-query'
import { IPropsGetTotalCancelOrder } from 'src/types'
import * as services from '../service/index'

interface IProps {
  group?: string[] | undefined
  salesModeId?: any[] | undefined
  brandId?: any[] | undefined
  outletId?: any[] | undefined
  channel?: string[] | undefined
  paymentMethodCode?: any[] | undefined
  startDate?: string | undefined
  endDate?: string | undefined
}
const useGetTotalCancelOrder = (props: IProps) => {
  const { group, salesModeId, brandId, outletId, channel, paymentMethodCode, startDate, endDate } = props

  const data = useQuery(
    ['data-total-cancel-order', group, salesModeId, brandId, outletId, channel, paymentMethodCode, startDate, endDate],
    async () => {
      const filter: IPropsGetTotalCancelOrder = {
        groups: group,
        salesModeIds: salesModeId,
        brandIds: brandId,
        outletIds: outletId,
        channels: channel,
        paymentMethodCodes: paymentMethodCode,
        startDate: startDate,
        endDate: endDate
      }
      return await services.dashboardSalesRequestGetTotalCancelOrder(filter)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetTotalCancelOrder
