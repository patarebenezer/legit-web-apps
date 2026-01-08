import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiPrintResponse } from '../types'

type IProps = {
  salesOrderOutId: string
}

const useGetSalesOrderPrint = (props: IProps) => {
  const { salesOrderOutId } = props

  const data = useQuery<IApiPrintResponse>(
    ['sales-order-print', salesOrderOutId || 'empty'],
    async () => {
      const { data: axiosData } = await services.getSalesOrderPrint(salesOrderOutId)
      return axiosData
    },
    {
      enabled: Boolean(salesOrderOutId)
    }
  )

  return data
}

export default useGetSalesOrderPrint
