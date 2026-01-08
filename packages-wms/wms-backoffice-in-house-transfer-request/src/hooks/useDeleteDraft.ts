import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDeleteDraft = () => {
  const data = useMutation(async (id: string) => {
    return await services.deleteDraft(id)
  })
  return data
}

export default useDeleteDraft
