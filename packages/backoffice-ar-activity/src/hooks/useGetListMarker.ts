import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListMarker = () => {
  return useQuery(['marker-list'], async () => {
    const { data } = await services.arOnrequestGetListMarker()
    return data
  })
}

export default useGetListMarker
