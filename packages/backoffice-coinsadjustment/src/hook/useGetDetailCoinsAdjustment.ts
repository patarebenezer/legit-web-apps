import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailCoinsAdjustment = (props: { coinId: string }) => {
  const { coinId } = props

  const data = useQuery(
    ['coins-adjustment-detail', coinId],
    async () => {
      return await services.coinsAdjustmentOnRequestDetail({ coinId })
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDetailCoinsAdjustment
