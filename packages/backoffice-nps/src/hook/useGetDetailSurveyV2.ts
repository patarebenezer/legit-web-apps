import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  surveyId: string
}

const useGetDetailSurveyV2 = (props: IProps) => {
  const { surveyId } = props

  const data = useQuery(
    ['survey-detail-v2', surveyId],
    async () => {
      return await services.NPSOnRequestDetailV2({ surveyId })
    },
    {
      enabled: Boolean(surveyId)
    }
  )
  return data
}

export default useGetDetailSurveyV2
