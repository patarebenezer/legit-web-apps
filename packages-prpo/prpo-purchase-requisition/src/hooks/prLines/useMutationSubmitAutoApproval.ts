import { useMutation } from '@tanstack/react-query'
import * as services from '../../service/index'

const useMutationSubmitAutoApproval = () => {
  const data = useMutation(async (payload: any) => {
    return await services.submitAutoApproval(payload)
  })
  return data
}

export default useMutationSubmitAutoApproval
