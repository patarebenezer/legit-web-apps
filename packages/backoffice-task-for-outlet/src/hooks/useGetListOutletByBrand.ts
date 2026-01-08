import { useQuery } from '@tanstack/react-query'
import * as services from '../services'
import { GetListBrandOutletParams } from 'src/types'

const useGetListOutletByBrand = (id: string, params: GetListBrandOutletParams) => {
  const data = useQuery(
    ['list-brand-outlet', id, params],
    () => {
      return services.getListBrandOutletById(id, params)
    },
    {
      enabled: !!id,
      refetchOnWindowFocus: false,
      keepPreviousData: true
    }
  )
  return data
}

export default useGetListOutletByBrand
