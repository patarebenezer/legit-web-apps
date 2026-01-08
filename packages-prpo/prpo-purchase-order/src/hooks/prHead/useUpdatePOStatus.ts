import { useMutation } from '@tanstack/react-query'
import { formUpdatePOStatus } from 'src/types'
import * as services from '../../service'

const useUpdatePOStatus = () => {
  const data = useMutation(async (payload: formUpdatePOStatus) => {
    return await services.updatePOStatus(payload)
  })
  return data
}

export default useUpdatePOStatus
