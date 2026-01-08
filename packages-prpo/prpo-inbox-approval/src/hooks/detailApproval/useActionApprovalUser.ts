import { useMutation } from '@tanstack/react-query'
import { FormUpdateValues } from 'src/types'
import * as services from '../../service'

const useActionApprovalUser = () => {
  const data = useMutation(async (payload: FormUpdateValues) => {
    return await services.actionApprovalUser(payload)
  })
  return data
}

export default useActionApprovalUser
