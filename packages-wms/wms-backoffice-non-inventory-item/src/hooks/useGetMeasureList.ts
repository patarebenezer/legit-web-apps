import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetMeasureList = (searchParam: string) => {
  const data = useQuery(['measure-list', searchParam || ''], () => {
    return services.getMeasureList(searchParam)
  })
  return data
}

export default useGetMeasureList
