import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListProgramCoins: any = () => {
  const data = useQuery(
    ['coins-program-dropdown'],
    async () => {
      const { data: axiosData } = await services.coinsAdjustmentOnRequestListProgram()
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListProgramCoins
