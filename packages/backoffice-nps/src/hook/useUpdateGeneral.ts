import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsGeneral } from '../types'

interface IProps {
  surveyId: string
}

const useUpdateGeneral = (props: IProps) => {
  const { surveyId } = props

  const data = useMutation(async (payload: IPropsGeneral) => {
    return await services.GeneralOnRequestUpdate(payload, surveyId)
  })
  return data
}

export default useUpdateGeneral
