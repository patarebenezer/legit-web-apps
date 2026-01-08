import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useUpdateMenuCategory = () => {
  const data = useMutation(async (payload: any) => {
    return await services.onUpdateListMenuCategotyById(payload)
  })
  return data
}

export default useUpdateMenuCategory
