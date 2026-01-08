import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseDetail } from 'src/types'

type IProps = {
  masterStorageId: string
}

const useGetDetail = (props: IProps) => {
  const { masterStorageId } = props

  const data = useQuery<IApiResponseDetail>(
    ['rack-management-detail', masterStorageId],
    async () => {
      const { data: axiosData } = await services.getDetail(masterStorageId)
      return axiosData
    },
    {
      enabled: masterStorageId !== '',
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetail
