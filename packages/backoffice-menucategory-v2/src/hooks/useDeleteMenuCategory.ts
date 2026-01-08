import { useMutation } from '@tanstack/react-query'
// import { IPropsDeleteVariantCategory } from 'src/types'
import * as services from '../service/index'

const useDeleteMenuCategory = () => {
  const data = useMutation(async (payload: any) => {
    return await services.onDeleteMenuCategory(payload)
  })
  return data
}

export default useDeleteMenuCategory
