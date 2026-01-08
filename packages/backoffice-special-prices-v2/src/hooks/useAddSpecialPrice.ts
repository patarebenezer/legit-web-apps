import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IRequestAddSpecialPrice } from '../types'

const useAddSpecialPrice = () => {
  const data = useMutation(async (payload: IRequestAddSpecialPrice) => {
    return await services.onRequestAddSpecialPrice(payload)
  })
  return data
}

export default useAddSpecialPrice
