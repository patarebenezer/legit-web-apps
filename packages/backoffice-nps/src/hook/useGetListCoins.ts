import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCoins = () => {
  const data = useQuery(
    ['general-dropdown-coins'],
    async () => {
      const { data: axiosData } = await services.GeneralSurveyOnrequestListCoins()
      return axiosData
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListCoins
