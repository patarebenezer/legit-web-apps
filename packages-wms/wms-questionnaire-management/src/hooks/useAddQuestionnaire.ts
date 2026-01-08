import { useMutation } from '@tanstack/react-query'
import * as services from '../services/index'
import { IPayloadCreateQuestionnaire } from '../types'

const useAddQuestionnaire = () => {
  const data = useMutation(async (payload: IPayloadCreateQuestionnaire) => {
    return await services.addQuestionnaire(payload)
  })
  return data
}

export default useAddQuestionnaire
