import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDeleteVariantCategory = () => {
  const data = useMutation(async (payload: any) => {
    return await services.onDeleteMenuTag(payload)
  })
  return data
}

export default useDeleteVariantCategory
