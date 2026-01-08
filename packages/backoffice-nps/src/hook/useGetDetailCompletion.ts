import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  surveyId: string
}

const useGetDetailCompletion = (props: IProps) => {
  const { surveyId } = props

  const data = useQuery(
    ['survey-detail-completion', surveyId],
    async () => {
      return await services.NPSOnRequestDetailCompletion({ surveyId })
    },
    {
      enabled: Boolean(surveyId)
    }
  )
  return data
}

export default useGetDetailCompletion
