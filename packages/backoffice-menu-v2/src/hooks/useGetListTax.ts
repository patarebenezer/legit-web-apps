import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListTax = () => {
  const data = useQuery(
    ['list-tax'],
    () => {
      return services.GetListTax()
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListTax
