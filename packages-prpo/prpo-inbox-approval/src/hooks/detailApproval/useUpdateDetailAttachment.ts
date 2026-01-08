import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useUpdateDetailAttachment = () => {
  const data = useMutation(async (payload: any) => {
    return await services.updateDetailAttachment(payload)
  })
  return data
}

export default useUpdateDetailAttachment
