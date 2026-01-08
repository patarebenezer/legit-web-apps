import { useMutation } from '@tanstack/react-query'
import * as services from '../services/index'
import { IPayloadCreateQuestionnaire } from '../types'

const useEditQuestionnaire = () => {
  const data = useMutation(async (payload: IPayloadCreateQuestionnaire) => {
    return await services.editQuestionnaire(payload, payload.id ?? '')
  })
  return data
}

export default useEditQuestionnaire
