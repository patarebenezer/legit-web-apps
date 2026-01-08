import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsGetGuestQuestion } from '../types'

const useGetGuestQuestion = () => {
  const data = useMutation(['get-guest-question'], (params: IParamsGetGuestQuestion) => {
    return services.getGuestQuestion(params)
  })
  return data
}

export default useGetGuestQuestion
