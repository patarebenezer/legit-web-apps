import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsTransactionReport } from '../types'
interface IProps {
  outletId?: any[] | undefined
  brandId?: any[] | undefined
  paymentMethodCode?: any[] | undefined
  salesModeId?: any[] | undefined
  group?: string[] | undefined
  platform?: string[] | undefined
  startDate?: string | undefined
  endDate?: string | undefined
}

const useGetDataTransactionReport = (props: IProps) => {
  const { outletId, brandId, paymentMethodCode, salesModeId, group, platform, startDate, endDate } = props

  const data = useQuery(
    ['data-transaction-report', outletId, brandId, paymentMethodCode, salesModeId, group, platform, startDate, endDate],
    async () => {
      const filter: IPropsTransactionReport = {
        outletIds: outletId,
        brandIds: brandId,
        paymentMethodCodes: paymentMethodCode,
        salesModeIds: salesModeId,
        groups: group,
        platforms: platform,
        startDate: startDate,
        endDate: endDate
      }

      return await services.dashboardSalesRequestTransactionReport(filter)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDataTransactionReport
