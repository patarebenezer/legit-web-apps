import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseDetail } from 'src/types'

type IProps = {
  pettyCashId: string
}

const useGetDetail = (props: IProps) => {
  const { pettyCashId } = props

  const data = useQuery<IApiResponseDetail>(
    ['petty-cash-detail', pettyCashId],
    async () => {
      const { data: axiosData } = await services.getDetail(pettyCashId)
      return axiosData
    },
    {
      enabled: pettyCashId !== '-99',
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetail
