import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { TApiDocuments } from '../types'

const useGetListDocuements = (search: string) => {
  const data = useQuery<TApiDocuments>(['im-list-doc', search ? search : 'empty'], async () => {
    const { data: axiosData } = await services.getListDocuments(search)
    return axiosData
  })

  return data
}

export default useGetListDocuements
