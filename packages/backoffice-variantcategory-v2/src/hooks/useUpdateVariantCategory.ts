import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useUpdateVariantCategory = () => {
  const data = useMutation(async (payload: any) => {
    return await services.vcOnUpdateVariantCategory(payload)
  })
  return data
}

export default useUpdateVariantCategory
