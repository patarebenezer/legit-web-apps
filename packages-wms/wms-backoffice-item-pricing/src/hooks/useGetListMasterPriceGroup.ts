import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

export interface IProps {
  code: string
  name: string
}

const useGetListMasterPriceGroup = () => {
  const data = useQuery(['item-pricing-master-price-group-list'], async () => {
    const { data: axiosData } = await services.getListMasterPriceGroupApi()
    return axiosData
  })

  return data
}

export default useGetListMasterPriceGroup
