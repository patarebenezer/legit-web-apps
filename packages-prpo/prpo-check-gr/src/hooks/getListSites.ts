import { useQuery } from '@tanstack/react-query'
import * as services from '../service'
import { IListSite } from 'src/types'

const useGetListSites = () => {
  const data = useQuery<IListSite[]>(
    ['sites-list'],
    async () => {
      const { data: axiosData } = await services.listSite()
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListSites
