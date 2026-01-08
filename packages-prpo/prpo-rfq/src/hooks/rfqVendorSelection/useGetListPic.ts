import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import { useAppSelector } from 'prpo/src/hooks/useStore'

const useGetListPic = () => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const data = useQuery<any>(
    ['listPic'],
    async () => {
      const { data: axiosData } = await services.rfqListPic({ username: userData.user_name })
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListPic
