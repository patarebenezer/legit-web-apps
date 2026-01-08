import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetOptionProduct = (params: string) => {
  let query = ''
  if (params != '') {
    query = `code=${params}&`
  }
  const data = useQuery(
    ['dropdown-list-product', query ? query : 'empty'],
    async () => await services.getListOptionProduct(query)
  )
  return data
}

export default useGetOptionProduct
