import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseDetail } from 'src/types'

type IProps = {
  sitesId: string
}

const useGetDetailSite = (props: IProps) => {
  const { sitesId } = props

  const data = useQuery<IApiResponseDetail>(
    ['site-detail', sitesId],
    async () => {
      const { data: axiosData } = await services.getDetailSite(sitesId)
      return axiosData
    },
    {
      enabled: sitesId !== '-99',
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailSite
