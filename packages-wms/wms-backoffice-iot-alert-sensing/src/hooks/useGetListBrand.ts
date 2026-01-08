import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiBrandResponse, IPropsParamsBrand } from '../types'

const useGetListBrand = (params: IPropsParamsBrand) => {
  const { brandCode, brandName } = params
  const data = useQuery<IApiBrandResponse>(['dashboard-warehouse-list-brand', brandCode, brandName], async () => {
    const { data: axiosData } = await services.getListBrand(params)
    return axiosData
  })

  return data
}

export default useGetListBrand
