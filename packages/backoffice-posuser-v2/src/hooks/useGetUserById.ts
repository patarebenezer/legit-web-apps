import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  posUserId: string
}

const useGetUserById = (props: IProps) => {
  const { posUserId } = props

  const data = useQuery(
    [posUserId],
    async () => {
      const filter = {
        id: posUserId
      }

      const { data: axiosData } = await services.onGetDetailUser(filter)
      return axiosData
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetUserById
