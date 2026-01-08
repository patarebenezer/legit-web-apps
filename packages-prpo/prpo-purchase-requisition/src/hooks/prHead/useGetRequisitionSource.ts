import { useQuery } from '@tanstack/react-query'
import * as services from '../../service'

const useGetRequisitionSource = () => {
  const data: any = useQuery(['requisitionSource-list'], () => {
    return services.requisitionSourceItemGetList()
  })
  return data
}

export default useGetRequisitionSource
