import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'
import type { IPropsAddGoodsReceive } from 'src/types'

const useRegisterGoodsReceive = () => {
  const data = useMutation(async (payload: IPropsAddGoodsReceive) => {
    const response = await services.goodsReceiveOnRequestAdd(payload)
    if (response?.status !== 200) return Promise.reject('Error While Registering Goods Receive')
    return response.data
  })
  return data
}

export default useRegisterGoodsReceive
