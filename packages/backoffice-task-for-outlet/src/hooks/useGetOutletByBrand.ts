import { useQuery } from '@tanstack/react-query'
import * as services from '../services/index'
import { IApiResponse, IPropsListOutlet } from '../types'

const useGetOutletByBrand = () => {
  const data = useQuery<IApiResponse>(
    ['table-data'],
    async () => {
      const filter: IPropsListOutlet = {
        brandId: '',
        outletId: '',
        outletName: '',
        outletCode: '',
        brandName: ''
      }

      const { data: axiosData } = await services.OutletsOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetOutletByBrand
