import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { TApiBrandResponse } from '../types'

const useGetListBrand = (search: string) => {
  const data = useQuery<TApiBrandResponse>(['im-list-brand', search ? search : 'empty'], async () => {
    const { data: axiosData } = await services.getListBrand(search)
    return axiosData
  })

  return data
}

export default useGetListBrand
