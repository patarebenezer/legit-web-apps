import { useMutation } from '@tanstack/react-query'
import { IPropsDeleteVariantCategory } from 'src/types'
import * as services from '../service/index'

const useDeleteVariantCategory = () => {
  const data = useMutation(async (payload: IPropsDeleteVariantCategory) => {
    return await services.vcOnDeleteVariantCategory(payload)
  })
  return data
}

export default useDeleteVariantCategory
