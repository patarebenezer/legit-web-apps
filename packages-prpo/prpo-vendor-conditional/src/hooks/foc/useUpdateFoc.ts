import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useUpdateFoc = () => {
  const data = useMutation(async (payload: any) => {
    return await services.updateFoc(payload)
  })
  return data
}

export default useUpdateFoc
