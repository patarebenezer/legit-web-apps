import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  surveyId: string
}

const useGetDetailSurvey = (props: IProps) => {
  const { surveyId } = props

  const data = useQuery(
    ['survey-detail', surveyId],
    async () => {
      return await services.NPSOnRequestDetail({ surveyId })
    },
    {
      enabled: Boolean(surveyId)
    }
  )
  return data
}

export default useGetDetailSurvey
