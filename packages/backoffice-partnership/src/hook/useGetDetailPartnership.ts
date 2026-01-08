import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailRaffles = (props: { partnershipId: string }) => {
  const { partnershipId } = props

  const data = useQuery(
    ['partnership-detail', partnershipId],
    async () => {
      return await services.partnershipOnRequestDetail({ partnershipId })
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDetailRaffles
