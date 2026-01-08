import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import { IApiResponseUserDataList } from 'src/types'

const useGetUserDataList = () => {
  const data = useQuery<IApiResponseUserDataList>(
    ['listuserdata'],
    async () => {
      const { data: axiosData } = await services.getUserDataList()

      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetUserDataList
