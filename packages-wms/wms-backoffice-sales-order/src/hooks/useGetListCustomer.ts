import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiCustomerResponse } from '../types'

export interface IProps {
  code: string
  name: string
}

const useGetListCustomer = (props: IProps) => {
  const { code, name } = props

  const data = useQuery<IApiCustomerResponse>(
    ['sales-order-customer-list-table-data', code, name],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: 100,
        pageIndex: 0,
        code: code,
        name: name
      }

      const { data: axiosData } = await services.getCustomerList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListCustomer
