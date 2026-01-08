import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useAddMenuCategory = () => {
  const data = useMutation(async (payload: any) => {
    return await services.onAddMenuCategory(payload)
  })
  return data
}

export default useAddMenuCategory
