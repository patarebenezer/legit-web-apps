import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseDetail } from 'src/types'

type IProps = {
  transferInvestigateId: string
}

const useGetDetail = (props: IProps) => {
  const { transferInvestigateId } = props

  const data = useQuery<IApiResponseDetail>(
    ['transfer-investigate-detail', transferInvestigateId],
    async () => {
      const { data: axiosData } = await services.getDetail(transferInvestigateId)
      return axiosData
    },
    {
      enabled: transferInvestigateId !== '-99',
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetail
