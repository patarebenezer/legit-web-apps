import { useMutation } from '@tanstack/react-query'
import * as services from '../../service/index'
import { IMoqCheckAutoApproval } from 'src/types'

const useCheckMoqAutoApproval = () => {
  const data = useMutation(async (payload: IMoqCheckAutoApproval) => {
    return await services.checkAutoApproval(payload)
  })
  return data
}

export default useCheckMoqAutoApproval
