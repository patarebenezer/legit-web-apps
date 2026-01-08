import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDeleteDraft = () => {
  const data = useMutation(async (jobOrderId: string) => {
    return await services.deleteDraft(jobOrderId)
  })
  return data
}

export default useDeleteDraft
