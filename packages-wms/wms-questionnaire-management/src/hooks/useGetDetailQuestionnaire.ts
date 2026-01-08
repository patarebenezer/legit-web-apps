import { useQuery } from '@tanstack/react-query'
import * as services from '../services/index'
import { isEmpty } from 'lodash'
import { IPayloadCreateQuestionnaire } from 'src/types'

const useGetDetailQuestionnaire = (id: string) => {
  const data = useQuery<IPayloadCreateQuestionnaire>(
    ['detail-questionnaire', id],
    async () => {
      const { data: axiosData } = await services.getDetailQuestionnaire(id)
      return axiosData
    },
    {
      enabled: !isEmpty(id),
      keepPreviousData: true
    }
  )

  return data
}

export default useGetDetailQuestionnaire
