import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  id: string
}

const useGetDetailPosNotificationById = (props: IProps) => {
  const { id } = props

  const data = useQuery(
    [id],
    async () => {
      const filter = {
        id: id
      }

      const { data: axiosData } = await services.onGetDetailPosNotificationById(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetDetailPosNotificationById
