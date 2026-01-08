import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsTopWorstSalesMenu } from '../types'

interface IProps {
  salesModeId?: any[] | undefined
  brandId?: any[] | undefined
  outletId?: any[] | undefined
  group?: string[] | undefined
  channel?: string[] | undefined
  paymentMethodCode?: any[] | undefined
  menuCategoryId?: any[] | undefined
  startDate?: string | undefined
  endDate?: string | undefined
}
const useGetDataTopWorstSalesMenu = (props: IProps) => {
  const { salesModeId, brandId, outletId, group, channel, paymentMethodCode, menuCategoryId, startDate, endDate } =
    props

  const data = useQuery(
    [
      'data-top-worst-sales-menu',
      salesModeId,
      brandId,
      outletId,
      group,
      channel,
      paymentMethodCode,
      menuCategoryId,
      startDate,
      endDate
    ],
    async () => {
      const filter: IPropsTopWorstSalesMenu = {
        salesModeIds: salesModeId,
        brandIds: brandId,
        outletIds: outletId,
        groups: group,
        channels: channel,
        paymentMethodCodes: paymentMethodCode,
        menuCategoryIds: menuCategoryId,
        startDate: startDate,
        endDate: endDate
      }
      return await services.dashboardSalesRequestTopWorstSalesMenu(filter)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDataTopWorstSalesMenu
