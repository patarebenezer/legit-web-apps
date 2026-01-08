import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useDeleteFoc = () => {
  const data = useMutation(async (payload: any) => {
    return await services.deleteFoc(payload)
  })
  return data
}

export default useDeleteFoc
