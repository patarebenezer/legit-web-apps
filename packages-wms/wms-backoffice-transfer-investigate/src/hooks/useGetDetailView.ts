import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseDetailView } from 'src/types'

type IProps = {
  transferInvestigateId: string
}

const useGetDetailView = (props: IProps) => {
  const { transferInvestigateId } = props

  const data = useQuery<IApiResponseDetailView>(
    ['transfer-investigate-detail', transferInvestigateId],
    async () => {
      const { data: axiosData } = await services.getDetailView(transferInvestigateId)
      return axiosData
    },
    {
      enabled: transferInvestigateId !== '-99',
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailView
