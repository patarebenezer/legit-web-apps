import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { TApiPrintGrSlipResponse } from '../types'

type IProps = {
  goodsReceivePurchaseOrderId: string
}

const useGetGrSlip = (props: IProps) => {
  const { goodsReceivePurchaseOrderId } = props

  const data = useQuery<TApiPrintGrSlipResponse>(
    ['gr-slip-print', goodsReceivePurchaseOrderId || 'empty'],
    async () => {
      const { data: axiosData } = await services.getGoodReceiveSlip(goodsReceivePurchaseOrderId)
      return axiosData
    },
    {
      enabled: Boolean(goodsReceivePurchaseOrderId)
    }
  )

  return data
}

export default useGetGrSlip
