import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListQuestionType = () => {
  const data = useQuery(['NPS-question-type-dropdown'], async () => {
    return await services.NPSOnrequestListQuestionType()
  })
  return data
}

export default useGetListQuestionType
