import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseDetail } from 'src/types'

type IProps = {
  salesOrderId: string
}

const useGetDetailSalesOrder = (props: IProps) => {
  const { salesOrderId } = props

  const data = useQuery<IApiResponseDetail>(
    ['sales-order-detail', salesOrderId],
    async () => {
      const { data: axiosData } = await services.getDetailSalesOrder(salesOrderId)
      return axiosData
    },
    {
      enabled: salesOrderId !== '-99',
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailSalesOrder
