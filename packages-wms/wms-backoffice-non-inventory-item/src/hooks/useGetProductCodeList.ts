import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetProductCodeList = (searchParam: string) => {
  const data = useQuery(['product-code-list', searchParam || ''], () => {
    return services.getProductCodeList(searchParam)
  })
  return data
}

export default useGetProductCodeList
