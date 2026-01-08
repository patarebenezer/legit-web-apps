import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseDetail } from 'src/types'

type IProps = {
  salesOrderOutId: string
}

const useGetDetailSalesOrderOut = (props: IProps) => {
  const { salesOrderOutId } = props

  const data = useQuery<IApiResponseDetail>(
    ['sales-order-detail-out', salesOrderOutId],
    async () => {
      const { data: axiosData } = await services.getDetailSalesOut(salesOrderOutId)
      return axiosData
    },
    {
      enabled: salesOrderOutId !== '-99',
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailSalesOrderOut
