import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetaiManagementCenterResponse } from 'src/types'

type IProps = {
  managementCenterId: string
}

const useGetDetail = (props: IProps) => {
  const { managementCenterId } = props

  const data = useQuery<IApiDetaiManagementCenterResponse>(
    ['brand-detail', managementCenterId],
    async () => {
      return await services.getDetailManagement(managementCenterId)
    },
    {
      enabled: managementCenterId !== '',
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetail
