import { useQuery } from '@tanstack/react-query'
import * as services from '../services/index'

const useGetListOutlet = (props: any) => {
  const { brandIds } = props

  const data = useQuery(
    ['outlet-dropdown-task-for-outlet', brandIds],
    async () => {
      return services.taskForOutletOnRequestListOutlet({ brandIds })
    },
    {}
  )

  return data
}

export default useGetListOutlet
