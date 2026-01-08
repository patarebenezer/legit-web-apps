import { useMutation } from '@tanstack/react-query'
// import { IPropsDeleteVariantCategory } from 'src/types'
import * as services from '../service/index'

const useDeletePaymentMethod = () => {
  const data = useMutation(async (payload: any) => {
    return await services.onDeletePaymentMethod(payload)
  })
  return data
}

export default useDeletePaymentMethod
