import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiPrintResponse } from '../types'

type IProps = {
  purchaseOrderId: string
}

const useGetGrSlip = (props: IProps) => {
  const { purchaseOrderId } = props

  const data = useQuery<IApiPrintResponse>(
    ['gr-slip-print', purchaseOrderId || 'empty'],
    async () => {
      const { data: axiosData } = await services.getGoodReceiveSlip(purchaseOrderId)
      return axiosData
    },
    {
      enabled: Boolean(purchaseOrderId)
    }
  )

  return data
}

export default useGetGrSlip
