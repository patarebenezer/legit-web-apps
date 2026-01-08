import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useAddListRole = () => {
  const data = useMutation(async (payload: any) => {
    return await services.onAddListRole(payload)
  })
  return data
}

export default useAddListRole
