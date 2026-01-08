import { useQuery } from '@tanstack/react-query'
import * as services from '../../service'

const useGetPageList = () => {
  const data: any = useQuery(['userPage-list'], () => {
    return services.pageGetList()
  })
  return data
}

export default useGetPageList
