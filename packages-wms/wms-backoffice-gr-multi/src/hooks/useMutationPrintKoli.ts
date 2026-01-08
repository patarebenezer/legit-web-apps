import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

type TParams = {
  goodsReceivePurchaseOrderProductId: string
}

const useMutationPrintKoli = () => {
  const data = useMutation(async (params: TParams) => {
    const response = await services.getPrintKoli(params.goodsReceivePurchaseOrderProductId)
    if (!response) return Promise.reject('Error get Data')
    return response
  })

  return data
}

export default useMutationPrintKoli
