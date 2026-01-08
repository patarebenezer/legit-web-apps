import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListProduct = () => {
  const data = useQuery(
    ['product-dropdown'],
    async () => {
      const filter = {
        name: '',
        brandId: null,
        brand: '',
        outletId: null,
        outlet: '',
        categoryId: null,
        category: '',
        isActive: null,
        longitude: null,
        latitude: null,
        search: ''
      }

      const { data: axiosData } = await services.widgetOnrequestGetListProduct(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListProduct
