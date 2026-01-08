import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiPrintDOResponse } from 'src/types'

type IProps = {
  deliveryOrderId: string
}

const useGetDeliveryOrderPrint = (props: IProps) => {
  const { deliveryOrderId } = props

  const data = useQuery<IApiPrintDOResponse>(
    ['transfer-out-do-print', deliveryOrderId || 'empty'],
    async () => {
      const { data: axiosData } = await services.getPrintDeliveryOrder(deliveryOrderId)
      return axiosData
    },
    {
      enabled: Boolean(deliveryOrderId)
    }
  )

  return data
}

export default useGetDeliveryOrderPrint
