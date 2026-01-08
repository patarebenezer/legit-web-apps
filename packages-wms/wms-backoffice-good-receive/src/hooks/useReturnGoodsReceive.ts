import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'
import type { IPropsReturnGoodsReceive } from 'src/types'

const useReturnGoodsReceive = () => {
  const data = useMutation(async (payload: IPropsReturnGoodsReceive) => {
    const response = await services.goodsReceiveOnRequestReturn(payload)
    if (response?.status !== 200) return Promise.reject('Error While Returning Goods Receive')
    return response.data
  })
  return data
}

export default useReturnGoodsReceive
