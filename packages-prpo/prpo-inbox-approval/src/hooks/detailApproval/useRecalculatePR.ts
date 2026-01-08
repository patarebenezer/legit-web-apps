import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useRecalculatePR = () => {
  const data = useMutation(async (payload: any) => {
    return await services.recalculatePR(payload)
  })
  return data
}

export default useRecalculatePR
