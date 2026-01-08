import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListMenuTag = () => {
  const payload = {
    pageSize: 500,
    pageIndex: 0,
    search: ''
  }
  const data = useQuery(
    ['list-menu-tag'],
    () => {
      return services.onRequestListMenuTag(payload)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListMenuTag
