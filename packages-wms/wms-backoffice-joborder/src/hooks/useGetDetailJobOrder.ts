import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailJobOrderResponse } from 'src/types'

type IProps = {
  jobOrderId: string
}

const useGetDetailJobOrder = (props: IProps) => {
  const { jobOrderId } = props

  const data = useQuery<IApiDetailJobOrderResponse>(
    ['job-order-detail', jobOrderId], // format brand-table-data it namaModule-table-listData
    async () => {
      const { data: axiosData } = await services.jobOrderOnRequestDetail(jobOrderId)
      return axiosData
    },
    {
      enabled: Boolean(jobOrderId),
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailJobOrder
