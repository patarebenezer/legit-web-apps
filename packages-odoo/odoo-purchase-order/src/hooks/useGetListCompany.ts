import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCompany = () => {
  const data = useQuery<any>(
    ['listCompanyName'],
    async () => {
      const { data: axiosData } = await services.getListCompany()
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetListCompany
