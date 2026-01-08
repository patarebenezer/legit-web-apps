import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiStockListResponse } from '../types'

interface IProps {
  search: string
}

const useGetListStockLocation = (props: IProps) => {
  const { search } = props

  const data = useQuery<IApiStockListResponse>(
    ['warehouse-list-stock-location', search ? search : 'empty'],
    async () => {
      const { data: axiosData } = await services.warehouseOnrequestGetListStockLocation(props)
      return axiosData
    }
  )
  return data
}

export default useGetListStockLocation
