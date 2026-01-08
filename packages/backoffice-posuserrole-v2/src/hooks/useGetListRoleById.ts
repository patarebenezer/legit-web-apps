import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  posUserRoleId: string
}

const useGetListRolaById = (props: IProps) => {
  const { posUserRoleId } = props

  const data = useQuery(
    [posUserRoleId],
    async () => {
      const filter = {
        id: posUserRoleId
      }

      const { data: axiosData } = await services.onGetDetailListRole(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListRolaById
