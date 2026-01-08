import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsAddPaymentMethod } from 'src/types'

const useAddPaymentMethod = () => {
  const data = useMutation(async (payload: IParamsAddPaymentMethod) => {
    return await services.onAddPaymentMethod(payload)
  })
  return data
}

export default useAddPaymentMethod
