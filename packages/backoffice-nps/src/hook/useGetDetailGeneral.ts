import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  surveyId: string
}

const useGetDetailGeneral = (props: IProps) => {
  const { surveyId } = props

  const data = useQuery(
    ['survey-general-detail', surveyId],
    async () => {
      return await services.GeneralOnRequestDetail({ surveyId })
    },
    {
      enabled: Boolean(surveyId)
    }
  )
  return data
}

export default useGetDetailGeneral
