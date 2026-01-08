import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'
import type { IPropsEditQtyReceivedGoodsReceive } from 'src/types'

const useEditQuantityReceivedGoodsReceive = () => {
  const data = useMutation(async (params: { gRPOProductId: string; payload: IPropsEditQtyReceivedGoodsReceive }) => {
    const { gRPOProductId, payload } = params

    const response = await services.goodsReceiveOnRequestEditQuantityReceived(gRPOProductId, payload)
    if (response?.status !== 200) return Promise.reject('Error While Editing Goods Receive Quantity Received')

    return response.data
  })

  return data
}

export default useEditQuantityReceivedGoodsReceive
