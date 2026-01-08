import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDeleteDraft = () => {
  const data = useMutation(async (transferRequestId: string) => {
    return await services.deleteDraft(transferRequestId)
  })
  return data
}

export default useDeleteDraft
