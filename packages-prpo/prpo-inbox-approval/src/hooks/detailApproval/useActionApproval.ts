import { useMutation } from '@tanstack/react-query'
import { FormUpdateValues } from 'src/types'
import * as services from '../../service'

const useActionApproval = () => {
  const data = useMutation(async (payload: FormUpdateValues) => {
    return await services.actionApproval(payload)
  })
  return data
}

export default useActionApproval
