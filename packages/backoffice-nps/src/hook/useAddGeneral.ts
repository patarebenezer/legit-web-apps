import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsGeneral } from '../types'

const useAddGeneral = () => {
  const data = useMutation(async (payload: IPropsGeneral) => {
    return await services.GeneralSurveyOnRequestAdd(payload)
  })
  return data
}

export default useAddGeneral
