import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { TApiPrintKolipResponse } from '../types'

type IProps = {
  goodsReceivePurchaseOrderProductId: string
}

const useGetPrintKoli = (props: IProps) => {
  const { goodsReceivePurchaseOrderProductId } = props

  const data = useQuery<TApiPrintKolipResponse>(
    ['gr-koli-print', goodsReceivePurchaseOrderProductId || 'empty'],
    async () => {
      const { data: axiosData } = await services.getPrintKoli(goodsReceivePurchaseOrderProductId)
      return axiosData
    },
    {
      enabled: Boolean(goodsReceivePurchaseOrderProductId)
    }
  )

  return data
}

export default useGetPrintKoli
