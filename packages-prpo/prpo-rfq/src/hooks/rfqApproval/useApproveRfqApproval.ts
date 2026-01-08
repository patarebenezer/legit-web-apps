import { useMutation } from '@tanstack/react-query'
import { FormCreateRfq } from 'src/types'
import * as services from '../../service'

const useApproveRfqApproval = () => {
  const data = useMutation(async (payload: any) => {
    return await services.aprroveRfqApproval(payload)
  })
  return data
}

export default useApproveRfqApproval
