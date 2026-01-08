import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useActionReject = () => {
  const data = useMutation(async (payload: any) => {
    return await services.actionConfirmReject(payload)
  })
  return data
}

export default useActionReject
