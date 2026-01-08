import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { TApiResponseTransferUom } from '../types'

type IProps = {
  purchaseOrderProductId: string
}

const useGetTransferUom = (props: IProps) => {
  const { purchaseOrderProductId } = props

  const data = useQuery<TApiResponseTransferUom>(
    ['get-transfer-uom-gr', purchaseOrderProductId || 'empty'],
    async () => {
      const { data: axiosData } = await services.getTransferUom(purchaseOrderProductId)
      return axiosData
    },
    {
      enabled: Boolean(purchaseOrderProductId)
    }
  )

  return data
}

export default useGetTransferUom
