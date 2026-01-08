import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDeleteCategory } from '../types'

const useDeleteCategory = () => {
  const data = useMutation(async (payload: IPropsDeleteCategory) => {
    return await services.categoryOnrequestDelete(payload)
  })
  return data
}

export default useDeleteCategory
