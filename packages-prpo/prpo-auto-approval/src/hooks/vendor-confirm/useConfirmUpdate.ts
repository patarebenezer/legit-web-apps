import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useActionUpdate = () => {
  const data = useMutation(async (payload: any) => {
    return await services.actionConfirmUpdate(payload)
  })
  return data
}

export default useActionUpdate
