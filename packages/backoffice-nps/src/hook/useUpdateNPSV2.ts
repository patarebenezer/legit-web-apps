import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsUpdateNPS } from '../types'

interface IProps {
  surveyId: string
}

const useUpdateNPSV2 = (props: IProps) => {
  const { surveyId } = props

  const data = useMutation(async (payload: IPropsUpdateNPS) => {
    return await services.NPSOnRequestUpdateV2(payload, surveyId)
  })
  return data
}

export default useUpdateNPSV2
