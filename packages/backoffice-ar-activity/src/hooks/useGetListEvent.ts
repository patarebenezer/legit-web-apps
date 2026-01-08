import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListEvent = () => {
  const data = useQuery(['event-dropdown'], async () => {
    const { data: axiosData } = await services.arOnRequestEventList()
    return axiosData
  })
  return data
}

export default useGetListEvent
