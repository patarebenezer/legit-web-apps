import { useMutation } from '@tanstack/react-query'
import * as services from '../services/index'

const useDuplicateQuestionnaire = () => {
  const data = useMutation(async (id: string) => {
    return await services.duplicateQuestionnaire(id)
  })
  return data
}

export default useDuplicateQuestionnaire
