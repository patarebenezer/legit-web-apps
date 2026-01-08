import { useQuery } from '@tanstack/react-query'
import * as services from '../services'
import { GetListBrandParams } from 'src/types'

const useGetListBrand = () => {
  const payload: GetListBrandParams = {
    search: '',
    status: '',
    group: ''
  }
  const data = useQuery(
    ['list-brand'],
    () => {
      return services.getListBrand(payload)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListBrand
