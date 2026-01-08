import { useMutation } from '@tanstack/react-query'
import * as services from '../services/index'

const useDeleteQuestionnaire = () => {
  const data = useMutation(async (id: string) => {
    return await services.deleteQuestionnaire(id)
  })
  return data
}

export default useDeleteQuestionnaire
