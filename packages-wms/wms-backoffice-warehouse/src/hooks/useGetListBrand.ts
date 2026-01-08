import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiBrandResponse } from '../types'

const useGetListBrand = (brandCode: string, sitesCode: string) => {
  const data = useQuery<IApiBrandResponse>(
    ['warehouse-list-brand', brandCode ? brandCode : 'empty', sitesCode],
    async () => {
      const { data: axiosData } = await services.warehouseOnrequestGetListBrand(brandCode, sitesCode)
      return axiosData
    }
  )

  return data
}

export default useGetListBrand
