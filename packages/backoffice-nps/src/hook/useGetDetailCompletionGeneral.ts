import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  surveyId: string
}

const useGetDetailCompletionGeneral = (props: IProps) => {
  const { surveyId } = props

  const data = useQuery(
    ['survey-detail-completion-general', surveyId],
    async () => {
      return await services.GeneralOnRequestDetailCompletion({ surveyId })
    },
    {
      enabled: Boolean(surveyId)
    }
  )
  return data
}

export default useGetDetailCompletionGeneral
