import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useAddVariantCategory = () => {
  const data = useMutation(async (payload: any) => {
    return await services.vcOnAddVariantCategory(payload)
  })
  return data
}

export default useAddVariantCategory
